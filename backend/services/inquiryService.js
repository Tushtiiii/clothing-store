const Inquiry = require('../models/Inquiry');
const createError = require('http-errors');

/** Add a new inquiry (question) from a customer */
async function addInquiry({ customerId, productId, question }) {
  if (!question || typeof question !== 'string' || !question.trim()) {
    throw createError(400, 'Question is required');
  }
  const inquiry = new Inquiry({
    customer: customerId,
    product: productId,
    question: question.trim(),
  });
  try {
    await inquiry.save();
  } catch (err) {
    if (err.code === 11000) {
      throw createError(409, 'Duplicate inquiry');
    }
    throw err;
  }
  return inquiry;
}

/** Get all inquiries for a merchant (no auth check here, controller should enforce) */
async function getAllInquiries() {
  return await Inquiry.find()
    .populate('customer', 'name email')
    .populate('product', 'name')
    .sort({ createdAt: -1 })
    .exec();
}

/** Reply to an inquiry */
async function replyToInquiry(inquiryId, reply) {
  if (!reply || typeof reply !== 'string' || !reply.trim()) {
    throw createError(400, 'Reply text required');
  }
  const inquiry = await Inquiry.findById(inquiryId);
  if (!inquiry) throw createError(404, 'Inquiry not found');
  inquiry.reply = reply.trim();
  await inquiry.save();
  return inquiry;
}

/** Get inquiries for a specific product (customer view) */
async function getInquiriesByProduct(productId) {
  return await Inquiry.find({ product: productId })
    .populate('customer', 'name')
    .sort({ createdAt: -1 })
    .exec();
}

module.exports = { addInquiry, getAllInquiries, replyToInquiry, getInquiriesByProduct };