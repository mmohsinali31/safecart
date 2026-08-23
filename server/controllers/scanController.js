const { extractIngredientsViaGemini } = require('../services/vision/geminiVisionService');
const { parseAndTagIngredients } = require('../services/parsing/ingredientParserService');
const { runAnalysisAgent } = require('../services/agent/agentOrchestrator');
const MedicalProfile = require('../models/MedicalProfile');
const ScanHistory = require('../models/ScanHistory');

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

    const savedScan = await ScanHistory.create({
      user: req.userId,
      rawText,
      overallVerdict: verdict.overallVerdict,
      confidence: verdict.confidence,
      ingredients: verdict.ingredients,
      notes: verdict.notes,
    });

    res.json({ scanId: savedScan._id, verdict });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/scan/:id
const getScanById = async (req, res) => {
  try {
    const scan = await ScanHistory.findOne({ _id: req.params.id, user: req.userId });

    if (!scan) {
      return res.status(404).json({ message: 'Scan not found' });
    }

    res.json(scan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { scanLabel, getScanById };