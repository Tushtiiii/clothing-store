const { protect, authorize } = require('./authMiddleware');
module.exports = protect; // default export same as previous usage
module.exports.authorize = authorize;
