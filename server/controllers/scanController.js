const { extractIngredientsViaGemini } = require('../services/vision/geminiVisionService');
const { parseAndTagIngredients } = require('../services/parsing/ingredientParserService');
const { runAnalysisAgent } = require('../services/agent/agentOrchestrator');
const MedicalProfile = require('../models/MedicalProfile');

// POST /api/scan/upload
const scanLabel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image uploaded' });
    }

    const profile = await MedicalProfile.findOne({ user: req.userId });
    const userProfile = {
      allergies: profile?.allergies || [],
      diabetic: profile?.diabetic || false,
    };

    const rawText = await extractIngredientsViaGemini(req.file.path);
    const parsedIngredients = parseAndTagIngredients(rawText);
    const verdict = await runAnalysisAgent(parsedIngredients, userProfile);

    res.json({ rawText, parsedIngredients, verdict });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { scanLabel };