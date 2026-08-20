const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { saveProfile } = require('../controllers/profileController');

router.post('/', protect, saveProfile);

module.exports = router;