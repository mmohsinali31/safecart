const mongoose = require('mongoose');

const productReviewSchema = new mongoose.Schema({
  productNameKey: { type: String, required: true, unique: true, index: true },
  productName: String,
  brandStatement: String,
  reviewSentiment: { type: String, enum: ['positive', 'mixed', 'negative', 'insufficient data'] },
  reviewHighlights: {
    positive: [String],
    negative: [String],
  },
  summary: String,
  sources: [{ title: String, url: String }],
  confidence: { type: String, enum: ['high', 'medium', 'low'] },
  flagged: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('ProductReview', productReviewSchema);