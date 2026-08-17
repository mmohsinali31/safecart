const express = require('express');
const router = express.Router();
const uploadLabelImage = require('../middleware/uploadMiddleware');
const { scanLabel } = require('../controllers/scanController');

router.post('/upload', uploadLabelImage, scanLabel);

module.exports = router;