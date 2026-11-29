const mongoose = require('mongoose');
const { Schema, model } = mongoose;

/**
 * Order schema – captures a snapshot of the purchase at the moment of ordering.
 *   - items store denormalized product info (name, size) and price snapshot.
 *   - deliveryMethod: 'home' | 'store'
 *   - paymentMethod: 'online' | 'pay_at_store'
 *   - paymentStatus: 'pending' | 'paid' | 'failed'
 *   - status: order workflow state (Placed, Confirmed, Ready, Out for Delivery, Completed, Cancelled)
 */
const orderItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true }, // denormalized product name for history
  size: { type: String }, // optional size selection
  quantity: { type: Number, required: true, min: 1 },
  unitPrice: { type: Number, required: true }, // final selling price (discount if present) at order time
  totalPrice: { type: Number, required: true },
});

const orderSchema = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true }, // e.g., UUID or timestamp‑based
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    subtotal: { type: Number, required: true }, // sum of item totalPrice
    deliveryMethod: { type: String, enum: ['home', 'store'], required: true },
    address: {
      line1: { type: String },
      line2: { type: String },
      city: { type: String },
      state: { type: String },
      zip: { type: String },
      country: { type: String },
    }, // required only for home delivery (validated in service)
    paymentMethod: { type: String, enum: ['online', 'pay_at_store'], required: true },
    paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
    status: {
      type: String,
      enum: ['Placed', 'Confirmed', 'Ready', 'Out for Delivery', 'Completed', 'Cancelled'],
      default: 'Placed',
    },
  },
  { timestamps: true }
);

// Frequently queried fields – create indexes
orderSchema.index({ orderNumber: 1 });
orderSchema.index({ customer: 1, status: 1 });
orderSchema.index({ status: 1 });

module.exports = model('Order', orderSchema);
