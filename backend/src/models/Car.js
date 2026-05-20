const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Car name is required'], trim: true },
  model: { type: String, required: [true, 'Car model is required'] },
  year: { type: Number, required: [true, 'Year is required'] },
  chassis: { type: String },
  engine: { type: String, required: [true, 'Engine info is required'] },
  horsepower: { type: Number },
  weight: { type: Number, comment: 'in kg' },
  topSpeed: { type: Number, comment: 'in km/h' },
  acceleration: { type: String, comment: '0-100 km/h time' },
  downforce: { type: String },
  tires: { type: String },
  image: { type: String, default: '' },
  images: [String],
  description: { type: String },
  highlights: [String],
  championships: { type: Number, default: 0 },
  wins: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Car', CarSchema);
