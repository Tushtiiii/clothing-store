const express = require('express');
const router = express.Router();
const publicCtrl = require('../controllers/publicProductController');

// Public product endpoints
// 1️⃣ Get all active products with pagination, sorting, filtering, and search
router.get('/', publicCtrl.getAllActive);

// 2️⃣ Get products by category (active only)
router.get('/category/:categoryId', publicCtrl.getByCategory);

// 3️⃣ Get product details by ID (active only)
router.get('/:id', publicCtrl.getById);

// 4️⃣ Search products – handled via `q` query param on the list endpoint, but expose alias
router.get('/search', publicCtrl.search);

module.exports = router;
