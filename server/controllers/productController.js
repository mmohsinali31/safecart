const ProductReview = require('../models/ProductReview');
const { runReviewAggregatorAgent } = require('../services/agent/reviewAggregatorAgent');

const CACHE_MAX_AGE_DAYS = 30;

const getProductReviews = async (req, res) => {
  try {
    const { productName } = req.body;

    if (!productName || productName.trim().length === 0) {
      return res.status(400).json({ message: 'Product name is required' });
    }

    const key = productName.trim().toLowerCase();
    const existing = await ProductReview.findOne({ productNameKey: key });

    if (existing && !existing.flagged) {
      const ageInDays = (Date.now() - existing.updatedAt) / (1000 * 60 * 60 * 24);
      if (ageInDays < CACHE_MAX_AGE_DAYS) {
        return res.json({ ...existing.toObject(), cached: true });
      }
    }

    const result = await runReviewAggregatorAgent(productName.trim());

    const saved = await ProductReview.findOneAndUpdate(
      { productNameKey: key },
      { productNameKey: key, productName: productName.trim(), ...result, flagged: false },
      { new: true, upsert: true }
    );

    res.json({ ...saved.toObject(), cached: false });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const flagProductReview = async (req, res) => {
  try {
    const updated = await ProductReview.findByIdAndUpdate(
      req.params.id,
      { flagged: true },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Result not found' });
    }

    res.json({ message: "Thanks — this result will be re-researched next time it's requested." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProductReviews, flagProductReview };