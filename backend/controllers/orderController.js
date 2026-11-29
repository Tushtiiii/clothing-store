const orderService = require('../services/orderService');
const createError = require('http-errors');

/**
 * Place a new order.
 * Expected body: { deliveryMethod, address?, paymentMethod }
 * Authenticated user ID is taken from req.user (set by auth middleware).
 */
exports.placeOrder = async (req, res, next) => {
  try {
    const { deliveryMethod, address, paymentMethod } = req.body;
    if (!deliveryMethod || !paymentMethod) {
      throw createError(400, 'deliveryMethod and paymentMethod are required');
    }
    const order = await orderService.placeOrder({
      userId: req.user.id,
      deliveryMethod,
      address,
      paymentMethod,
    });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

/** Get a customer's own order history */
exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await orderService.getCustomerOrders(req.user.id);
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

/** Get details of a single order (customer can access own, merchant any) */
exports.getOrder = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    // If requester is a customer, ensure they own the order
    if (req.user.role === 'customer' && order.customer.toString() !== req.user.id) {
      throw createError(403, 'Access denied');
    }
    res.json(order);
  } catch (err) {
    next(err);
  }
};

/** Cancel an order – only allowed when status is Placed */
exports.cancelOrder = async (req, res, next) => {
  try {
    const isMerchant = req.user.role === 'merchant';
    const order = await orderService.cancelOrder(req.params.id, req.user.id, isMerchant);
    res.json(order);
  } catch (err) {
    next(err);
  }
};

/** Merchant: update order status */
exports.updateStatus = async (req, res, next) => {
  try {
    if (req.user.role !== 'merchant') {
      throw createError(403, 'Merchant role required');
    }
    const { status } = req.body;
    if (!status) throw createError(400, 'New status required');
    const order = await orderService.updateOrderStatus(req.params.id, status);
    res.json(order);
  } catch (err) {
    next(err);
  }
};

/** Merchant: list all orders with optional status filter */
exports.listOrders = async (req, res, next) => {
  try {
    if (req.user.role !== 'merchant') {
      throw createError(403, 'Merchant role required');
    }
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const orders = await orderService.getAllOrders(filter);
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  placeOrder: exports.placeOrder,
  getMyOrders: exports.getMyOrders,
  getOrder: exports.getOrder,
  cancelOrder: exports.cancelOrder,
  updateStatus: exports.updateStatus,
  listOrders: exports.listOrders,
};
