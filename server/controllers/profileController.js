const MedicalProfile = require('../models/MedicalProfile');

const saveProfile = async (req, res) => {
  try {
    const { allergies, diabetic, otherConditions } = req.body;

    let profile = await MedicalProfile.findOne({
      user: req.user.id
    });

    if (profile) {
      profile.allergies = allergies;
      profile.diabetic = diabetic;
      profile.otherConditions = otherConditions;

      await profile.save();
    } else {
      profile = await MedicalProfile.create({
        user: req.user.id,
        allergies,
        diabetic,
        otherConditions
      });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  saveProfile
};