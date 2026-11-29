const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Review schema for product feedback from customers
const reviewSchema = new Schema(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true },
  },
  { timestamps: true }
);

// Ensure a customer can leave only one review per product (optional business rule)
reviewSchema.index({ customer: 1, product: 1 }, { unique: true });

module.exports = model('Review', reviewSchema);
