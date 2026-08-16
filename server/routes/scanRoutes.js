const express = require('express');
const router = express.Router();
const uploadLabelImage = require('../middleware/uploadMiddleware');
const { scanLabel } = require('../controllers/scanController');
const { testGeminiOcr } = require('../controllers/geminiTestController');

router.post('/upload', uploadLabelImage, scanLabel);
router.post('/test-gemini', uploadLabelImage, testGeminiOcr);

module.exports = router;