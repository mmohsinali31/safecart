const express = require('express');
const router = express.Router();
const  protect  = require('../middleware/authMiddleware');
const uploadLabelImage = require('../middleware/uploadMiddleware');
const { scanLabel } = require('../controllers/scanController');

router.post('/upload', protect, uploadLabelImage, scanLabel);

module.exports = router;