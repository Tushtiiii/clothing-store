const mongoose = require('mongoose');
const { Schema, model } = mongoose;

// Inquiry schema captures a question from a customer about a product and the merchant's reply
const inquirySchema = new Schema(
  {
    customer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    question: { type: String, required: true, trim: true },
    reply: { type: String, default: '', trim: true }, // merchant's answer; empty if not answered yet
  },
  { timestamps: true }
);

// Optional: a unique pair ensures the same customer cannot post identical question repeatedly
inquirySchema.index({ customer: 1, product: 1, question: 1 }, { unique: true });

module.exports = model('Inquiry', inquirySchema);
