const mongoose = require('mongoose');

const DriverSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Driver name is required'], trim: true },
  number: { type: Number, required: [true, 'Car number is required'] },
  nationality: { type: String, required: [true, 'Nationality is required'] },
  dateOfBirth: { type: Date },
  age: { type: Number },
  championships: { type: Number, default: 0 },
  wins: { type: Number, default: 0 },
  podiums: { type: Number, default: 0 },
  poles: { type: Number, default: 0 },
  fastestLaps: { type: Number, default: 0 },
  careerPoints: { type: Number, default: 0 },
  image: { type: String, default: '' },
  description: { type: String },
  status: { type: String, enum: ['current', 'past'], default: 'current' },
  team: { type: String, default: 'Mercedes-AMG Petronas F1 Team' },
  seasons: [{ year: Number, points: Number, position: Number }],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Driver', DriverSchema);
