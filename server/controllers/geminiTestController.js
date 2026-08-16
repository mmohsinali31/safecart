const { extractIngredientsViaGemini } = require('../services/vision/geminiVisionService');

// POST /api/scan/test-gemini
const testGeminiOcr = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const rawText = await extractIngredientsViaGemini(req.file.path);

    res.json({ rawText });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { testGeminiOcr };