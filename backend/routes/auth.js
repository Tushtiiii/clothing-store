const express = require('express');
const { registerCustomer, login } = require('../controllers/authController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.post('/register', registerCustomer); // customer registration only
router.post('/login', login); // both customer and merchant login

// Example protected merchant route (just a placeholder)
router.get('/merchant/dashboard', protect, authorize('merchant'), (req, res) => {
  res.json({ message: `Welcome merchant ${req.user.name}` });
});

// Example protected customer route
router.get('/customer/profile', protect, authorize('customer'), (req, res) => {
  res.json({ profile: req.user });
});

module.exports = router;
