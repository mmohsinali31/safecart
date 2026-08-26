const ScanHistory = require('../models/ScanHistory');

const getDashboardData = async (req, res) => {
  try {
    const scans = await ScanHistory.find({ user: req.userId })
      .sort({ createdAt: -1 })
      .select('overallVerdict confidence createdAt notes');

    const stats = {
      total: scans.length,
      safe: scans.filter((s) => s.overallVerdict === 'safe').length,
      caution: scans.filter((s) => s.overallVerdict === 'caution').length,
      unsafe: scans.filter((s) => s.overallVerdict === 'unsafe').length,
    };

    res.json({ scans, stats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getDashboardData };