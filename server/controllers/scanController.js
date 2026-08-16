const { extractTextFromImage } = require('../services/ocr/ocrService');

// POST /api/scan/upload
const scanLabel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const rawText = await extractTextFromImage(req.file.path);

    res.json({ rawText });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { scanLabel };