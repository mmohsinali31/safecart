const mongoose = require('mongoose');

const medicalProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  allergies: [{ type: String }],
  diabetic: { type: Boolean, default: false },
  otherConditions: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('MedicalProfile', medicalProfileSchema);