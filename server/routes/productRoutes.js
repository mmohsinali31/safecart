const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { productLookupLimiter } = require('../middleware/rateLimitMiddleware');
const { getProductReviews, flagProductReview } = require('../controllers/productController');

router.post('/reviews', protect, productLookupLimiter, getProductReviews);
router.patch('/reviews/:id/flag', protect, flagProductReview);

module.exports = router;