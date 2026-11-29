const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const createError = require('http-errors');
const { v4: uuidv4 } = require('uuid');

/** Validate home delivery eligibility */
async function validateHomeDelivery(cartItems) {
  const productIds = cartItems.map(i => i.product);
  const products = await Product.find({ _id: { $in: productIds } }).select('homeDeliveryAvailable');
  const unavailable = products.filter(p => !p.homeDeliveryAvailable);
  if (unavailable.length) {
    const ids = unavailable.map(p => p._id).join(', ');
    throw createError(400, `Products ${ids} do not support home delivery`);
  }
}

/** Compute final price */
function finalPrice(product) {
  return product.discountPrice != null && product.discountPrice < product.price
    ? product.discountPrice
    : product.price;
}

/** Generate order number */
function generateOrderNumber() {
  return uuidv4().replace(/-/g, '').toUpperCase();
}

/** Place a new order */
async function placeOrder({ userId, deliveryMethod, address, paymentMethod }) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    // Load active cart
    const cart = await Cart.findOne({ user: userId, isActive: true })
      .populate('items.product')
      .session(session);
    if (!cart || cart.items.length === 0) {
      throw createError(400, 'Cart is empty');
    }

    // Delivery rules validation
    if (deliveryMethod === 'home') {
      await validateHomeDelivery(cart.items);
      if (!address || !address.line1) {
        throw createError(400, 'Delivery address required for home delivery');
      }
    }
    if (paymentMethod === 'pay_at_store' && deliveryMethod !== 'store') {
      throw createError(400, 'Pay‑at‑Store is only allowed with Store pickup');
    }
    if (deliveryMethod === 'home' && paymentMethod !== 'online') {
      throw createError(400, 'Home delivery requires online payment');
    }

    // Compute subtotal and order items snapshot
    let subtotal = 0;
    const orderItems = [];
    for (const cartItem of cart.items) {
      const prod = cartItem.product;
      if (prod.stock < cartItem.quantity) {
        throw createError(400, `Insufficient stock for product ${prod._id}`);
      }
      const unit = finalPrice(prod);
      const total = unit * cartItem.quantity;
      subtotal += total;
      orderItems.push({
        product: prod._id,
        name: prod.name,
        size: cartItem.size,
        quantity: cartItem.quantity,
        unitPrice: unit,
        totalPrice: total,
      });
    }

    // Create order document
    const order = new Order({
      orderNumber: generateOrderNumber(),
      customer: userId,
      items: orderItems,
      subtotal,
      deliveryMethod,
      address: deliveryMethod === 'home' ? address : {},
      paymentMethod,
      paymentStatus: paymentMethod === 'online' ? 'pending' : 'paid',
      status: 'Placed',
    });
    await order.save({ session });

    // Send notifications (non‑blocking)
    const { notifyMerchantNewOrder, notifyCustomerOrderConfirmation } = require('../services/notificationService');
    const populatedOrder = await order.populate('customer', 'email');
    notifyMerchantNewOrder(populatedOrder).catch(err => console.warn('Merchant notification failed', err));
    notifyCustomerOrderConfirmation(populatedOrder).catch(err => console.warn('Customer confirmation email failed', err));

    // Adjust stock
    for (const cartItem of cart.items) {
      await Product.updateOne(
        { _id: cartItem.product._id },
        { $inc: { stock: -cartItem.quantity } },
        { session }
      );
    }

    // Empty cart
    cart.isActive = false;
    await cart.save({ session });

    await session.commitTransaction();
    session.endSession();
    return order;
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
}

/** Retrieve orders for a specific customer */
async function getCustomerOrders(userId) {
  return await Order.find({ customer: userId })
    .populate('items.product')
    .sort({ createdAt: -1 })
    .exec();
}

/** Retrieve a single order */
async function getOrderById(orderId) {
  const order = await Order.findById(orderId).populate('items.product');
  if (!order) throw createError(404, 'Order not found');
  return order;
}

/** Valid status transitions */
const validTransitions = {
  Placed: ['Confirmed', 'Cancelled'],
  Confirmed: ['Ready', 'Cancelled'],
  Ready: ['Out for Delivery', 'Cancelled'],
  'Out for Delivery': ['Completed', 'Cancelled'],
  Completed: [],
  Cancelled: [],
};

/** Cancel an order – only when Placed */
async function cancelOrder(orderId, requesterId, isMerchant = false) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const query = { _id: orderId };
    if (!isMerchant) query.customer = requesterId;
    const order = await Order.findOne(query).session(session);
    if (!order) throw createError(404, 'Order not found');
    if (order.status !== 'Placed') {
      throw createError(400, 'Only orders with status Placed can be cancelled');
    }
    // Restore stock
    for (const item of order.items) {
      await Product.updateOne({ _id: item.product }, { $inc: { stock: item.quantity } }, { session });
    }
    order.status = 'Cancelled';
    order.paymentStatus = 'failed';
    await order.save({ session });
    await session.commitTransaction();
    session.endSession();
    return order;
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
}

/** Update order status – merchant only */
async function updateOrderStatus(orderId, newStatus) {
  const order = await Order.findById(orderId).populate('customer', 'email');
  if (!order) throw createError(404, 'Order not found');
  const allowed = validTransitions[order.status] || [];
  if (!allowed.includes(newStatus)) {
    throw createError(400, `Invalid status transition from ${order.status} to ${newStatus}`);
  }
  order.status = newStatus;
  await order.save();
  const { notifyCustomerStatusChange } = require('../services/notificationService');
  notifyCustomerStatusChange(order).catch(err => console.warn('Status change email failed', err));
  return order;
}

/** Get all orders (merchant) */
async function getAllOrders(filter = {}) {
  const query = {};
  if (filter.status) query.status = filter.status;
  return await Order.find(query)
    .populate('customer', 'name email')
    .populate('items.product', 'name photos')
    .sort({ createdAt: -1 })
    .exec();
}

module.exports = {
  placeOrder,
  getCustomerOrders,
  getOrderById,
  cancelOrder,
  updateOrderStatus,
  getAllOrders,
};
