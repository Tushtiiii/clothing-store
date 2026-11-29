const Review = require('../models/Review');
const Product = require('../models/Product');
const createError = require('http-errors');

/** Add a review for a product. Enforces rating 1-5 and one review per customer per product. */
async function addReview({ customerId, productId, rating, comment }) {
  if (rating < 1 || rating > 5) {
    throw createError(400, 'Rating must be between 1 and 5');
  }
  const product = await Product.findById(productId);
  if (!product) throw createError(404, 'Product not found');

  const review = new Review({ customer: customerId, product: productId, rating, comment });
  try {
    await review.save();
  } catch (err) {
    if (err.code === 11000) {
      throw createError(409, 'You have already reviewed this product');
    }
    throw err;
  }
  return review;
}

/** Get all reviews for a product, newest first */
async function getReviewsByProduct(productId) {
  return await Review.find({ product: productId })
    .populate('customer', 'name email')
    .sort({ createdAt: -1 })
    .exec();
}

module.exports = { addReview, getReviewsByProduct };