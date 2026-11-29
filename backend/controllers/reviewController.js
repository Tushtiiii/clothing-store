const { addReview, getReviewsByProduct } = require('../services/reviewService');
const createError = require('http-errors');

/** POST /reviews - add a review for a product */
exports.addReview = async (req, res, next) => {
  try {
    const { productId, rating, comment } = req.body;
    if (!productId) throw createError(400, 'productId required');
    const review = await addReview({
      customerId: req.user.id,
      productId,
      rating,
      comment,
    });
    res.status(201).json(review);
  } catch (err) {
    next(err);
  }
};

/** GET /products/:id/reviews - list reviews for a product */
exports.listReviews = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const reviews = await getReviewsByProduct(productId);
    res.json(reviews);
  } catch (err) {
    next(err);
  }
};
