const express = require('express');
const { getWomensClothing } = require('../controllers/fakeStoreController');

const router = express.Router();

router.get('/womens-clothing', getWomensClothing);

module.exports = router;
