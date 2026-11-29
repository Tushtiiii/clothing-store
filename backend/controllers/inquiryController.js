const { addInquiry, getAllInquiries, replyToInquiry, getInquiriesByProduct } = require('../services/inquiryService');
const createError = require('http-errors');

/** POST /inquiries - customer adds a question */
exports.askQuestion = async (req, res, next) => {
  try {
    const { productId, question } = req.body;
    if (!productId) throw createError(400, 'productId required');
    const inquiry = await addInquiry({
      customerId: req.user.id,
      productId,
      question,
    });
    res.status(201).json(inquiry);
  } catch (err) {
    next(err);
  }
};

/** GET /inquiries - merchant view all inquiries */
exports.listInquiries = async (req, res, next) => {
  try {
    // Assume auth middleware ensures merchant role
    const inquiries = await getAllInquiries();
    res.json(inquiries);
  } catch (err) {
    next(err);
  }
};

/** PATCH /inquiries/:id/reply - merchant replies */
exports.reply = async (req, res, next) => {
  try {
    const { reply } = req.body;
    const inquiryId = req.params.id;
    const updated = await replyToInquiry(inquiryId, reply);
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

/** GET /products/:productId/inquiries - public view inquiries for a product */
exports.getInquiriesForProduct = async (req, res, next) => {
  try {
    const productId = req.params.productId;
    const inquiries = await getInquiriesByProduct(productId);
    res.json(inquiries);
  } catch (err) {
    next(err);
  }
};
