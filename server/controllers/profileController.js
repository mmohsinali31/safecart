const MedicalProfile = require('../models/MedicalProfile');

const saveProfile = async (req, res) => {
  try {
    const { allergies, diabetic, otherConditions } = req.body;

    let profile = await MedicalProfile.findOne({ user: req.userId });

    if (profile) {
      profile.allergies = allergies;
      profile.diabetic = diabetic;
      profile.otherConditions = otherConditions;
      await profile.save();
    } else {
      profile = await MedicalProfile.create({
        user: req.userId,
        allergies,
        diabetic,
        otherConditions,
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const profile = await MedicalProfile.findOne({ user: req.userId });
    // no profile yet → sensible empty shape, not a 404 — lets the frontend
    // render an editable blank form instead of special-casing "not found"
    res.json(profile || { allergies: [], diabetic: false, otherConditions: [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { saveProfile, getProfile };