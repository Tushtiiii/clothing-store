const { sendMail } = require('./emailService');
const logger = console; // replace with proper logger

// Merchant email address – configure via env var
const MERCHANT_EMAIL = process.env.MERCHANT_EMAIL || 'merchant@example.com';

/** Send email to merchant when a new order is placed */
async function notifyMerchantNewOrder(order) {
  const subject = `New Order #${order.orderNumber}`;
  const html = `<p>A new order has been placed.</p><p>Order ID: ${order._id}<br/>Customer: ${order.customer}<br/>Total: $${order.subtotal}</p>`;
  const success = await sendMail({ to: MERCHANT_EMAIL, subject, html });
  if (!success) {
    logger.warn('Failed to send merchant new order email');
  }
  return success;
}

/** Send order confirmation email to the customer */
async function notifyCustomerOrderConfirmation(order) {
  // Assume order.customer has email populated or fetch via populate elsewhere
  const to = order.customerEmail || (order.customer && order.customer.email) || '';
  if (!to) {
    logger.warn('Customer email not available for order confirmation');
    return false;
  }
  const subject = `Your Order #${order.orderNumber} Confirmation`;
  const html = `<p>Thank you for your purchase!</p><p>Order ID: ${order._id}<br/>Total: $${order.subtotal}</p>`;
  const success = await sendMail({ to, subject, html });
  if (!success) {
    logger.warn('Failed to send customer order confirmation email');
  }
  return success;
}

/** Notify customer when order status changes */
async function notifyCustomerStatusChange(order) {
  const to = order.customerEmail || (order.customer && order.customer.email) || '';
  if (!to) {
    logger.warn('Customer email not available for status change notification');
    return false;
  }
  const subject = `Your Order #${order.orderNumber} is now ${order.status}`;
  const html = `<p>Update: Your order status changed to <strong>${order.status}</strong>.</p>`;
  const success = await sendMail({ to, subject, html });
  if (!success) {
    logger.warn('Failed to send status change email');
  }
  return success;
}

module.exports = {
  notifyMerchantNewOrder,
  notifyCustomerOrderConfirmation,
  notifyCustomerStatusChange,
};