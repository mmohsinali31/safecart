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

    if (!profile) {
      return res.status(404).json({ message: 'No profile found' });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { saveProfile, getProfile };