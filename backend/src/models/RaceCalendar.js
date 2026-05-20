const mongoose = require('mongoose');

const RaceCalendarSchema = new mongoose.Schema({
  raceName: { type: String, required: [true, 'Race name is required'], trim: true },
  grandPrix: { type: String, required: true },
  circuit: { type: String, required: true },
  location: { type: String, required: true },
  country: { type: String, required: true },
  date: { type: Date, required: true },
  endDate: { type: Date },
  round: { type: Number, required: true },
  season: { type: Number, required: true },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], default: 'upcoming' },
  laps: { type: Number },
  circuitLength: { type: String },
  image: { type: String, default: '' },
  results: [
    {
      position: Number,
      driverName: String,
      team: String,
      time: String,
      points: Number,
      fastestLap: Boolean,
    },
  ],
  mercedesResult: {
    driver1Position: Number,
    driver2Position: Number,
    points: Number,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('RaceCalendar', RaceCalendarSchema);
