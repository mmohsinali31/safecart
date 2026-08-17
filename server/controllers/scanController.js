const { extractIngredientsViaGemini } = require('../services/vision/geminiVisionService');
const { parseAndTagIngredients } = require('../services/parsing/ingredientParserService');

// POST /api/scan/upload
const scanLabel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const rawText = await extractIngredientsViaGemini(req.file.path);
    const parsedIngredients = parseAndTagIngredients(rawText);

    res.json({ rawText, parsedIngredients });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { scanLabel };