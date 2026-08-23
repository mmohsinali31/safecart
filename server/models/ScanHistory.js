const mongoose = require('mongoose');

const ingredientVerdictSchema = new mongoose.Schema({
  name: String,
  status: { type: String, enum: ['safe', 'caution', 'unsafe'] },
  reason: String,
}, { _id: false });

const scanHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rawText: String,
  overallVerdict: { type: String, enum: ['safe', 'caution', 'unsafe'], required: true },
  confidence: { type: String, enum: ['high', 'medium', 'low'] },
  ingredients: [ingredientVerdictSchema],
  notes: String,
}, { timestamps: true });

module.exports = mongoose.model('ScanHistory', scanHistorySchema);