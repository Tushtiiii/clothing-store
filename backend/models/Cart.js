const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Simple Cart model – each user has one active cart.
// Items reference a product and store quantity/size information.
const cartItemSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true, min: 1 },
  size: { type: String }, // optional size variant
});

const cartSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [cartItemSchema],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = model('Cart', cartSchema);