const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const uploadLabelImage = require('../middleware/uploadMiddleware');
const { scanLabel, getScanById } = require('../controllers/scanController');

router.post('/upload', protect, uploadLabelImage, scanLabel);
router.get('/:id', protect, getScanById);

module.exports = router;