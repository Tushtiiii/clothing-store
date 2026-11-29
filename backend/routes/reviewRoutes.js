const express = require('express');
const router = express.Router();
const reviewCtrl = require('../controllers/reviewController');
const auth = require('../middleware/auth');

// Customer can add a review
router.post('/', auth, reviewCtrl.addReview);

// Public list reviews for a product
router.get('/product/:id', reviewCtrl.listReviews);

module.exports = router;
