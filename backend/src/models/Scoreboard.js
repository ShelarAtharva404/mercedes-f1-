const mongoose = require('mongoose');

const ScoreboardSchema = new mongoose.Schema({
  season: { type: Number, required: true },
  round: { type: Number },
  raceId: { type: mongoose.Schema.Types.ObjectId, ref: 'RaceCalendar' },
  driverStandings: [
    {
      position: Number,
      driverName: String,
      team: String,
      points: Number,
      wins: Number,
    },
  ],
  teamStandings: [
    {
      position: Number,
      team: String,
      points: Number,
      wins: Number,
    },
  ],
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Scoreboard', ScoreboardSchema);
