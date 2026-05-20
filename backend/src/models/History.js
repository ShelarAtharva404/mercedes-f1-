const mongoose = require('mongoose');

const HistorySchema = new mongoose.Schema({
  year: { type: Number, required: [true, 'Year is required'], unique: true },
  title: { type: String, required: true },
  achievements: [String],
  description: { type: String, required: true },
  image: { type: String, default: '' },
  championships: { type: Number, default: 0 },
  wins: { type: Number, default: 0 },
  drivers: [String],
  highlights: [String],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('History', HistorySchema);
