// backend/controllers/publicProductController.js
// Public product controller – provides read‑only endpoints for the storefront.
// The functions are intentionally lightweight; they support pagination, sorting,
// basic text search (via the `q` query param) and filtering by category.

const Product = require('../models/Product');

/** Helper to parse pagination / sorting query params */
function getQueryOptions(req) {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const limit = Math.max(parseInt(req.query.limit) || 20, 1);
  const skip = (page - 1) * limit;
  // Simple sort: e.g. sort=price:desc or sort=name:asc
  let sort = {};
  if (req.query.sort) {
    const [field, dir] = req.query.sort.split(':');
    sort[field] = dir === 'desc' ? -1 : 1;
  }
  return { page, limit, skip, sort };
}

/** GET /products – list active products with optional filters */
exports.getAllActive = async (req, res) => {
  try {
    const { page, limit, skip, sort } = getQueryOptions(req);
    const filter = { isActive: true };
    // Simple full‑text search on name/description if `q` is provided
    if (req.query.q) {
      const regex = new RegExp(req.query.q, 'i');
      filter.$or = [{ name: regex }, { description: regex }];
    }
    const products = await Product.find(filter)
      .populate('category')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .exec();
    const total = await Product.countDocuments(filter);
    res.json({ page, limit, total, products });
  } catch (err) {
    console.error('getAllActive error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/** GET /products/category/:categoryId – products for a given category */
exports.getByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const { page, limit, skip, sort } = getQueryOptions(req);
    const filter = { isActive: true, category: categoryId };
    const products = await Product.find(filter)
      .populate('category')
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .exec();
    const total = await Product.countDocuments(filter);
    res.json({ page, limit, total, products });
  } catch (err) {
    console.error('getByCategory error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/** GET /products/:id – single product detail (must be active) */
exports.getById = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true })
      .populate('category')
      .exec();
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    console.error('getById error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

/** GET /products/search – alias that forwards to getAllActive using `q` */
exports.search = async (req, res) => {
  // Re‑use the same logic as getAllActive – the `q` param will be honoured.
  return exports.getAllActive(req, res);
};
