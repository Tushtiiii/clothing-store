const express = require('express');
const router = express.Router();
const orderCtrl = require('../controllers/orderController');
const auth = require('../middleware/auth');

// Customer routes (protected)
router.post('/', auth, orderCtrl.placeOrder); // place order
router.get('/my', auth, orderCtrl.getMyOrders); // order history
router.get('/:id', auth, orderCtrl.getOrder); // order details
router.delete('/:id', auth, orderCtrl.cancelOrder); // cancel (if Placed)

// Merchant routes (protected, merchant role enforced in controller)
router.get('/', auth, orderCtrl.listOrders); // list all orders, filter by status via query
router.patch('/:id/status', auth, orderCtrl.updateStatus); // update status

module.exports = router;
