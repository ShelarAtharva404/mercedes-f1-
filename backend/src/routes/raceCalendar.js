// raceCalendar.js
const express = require('express');
const router = express.Router();
const RaceCalendar = require('../models/RaceCalendar');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(RaceCalendar)).post(protect, authorize('admin'), factory.createOne(RaceCalendar));
router.route('/:id')
  .get(factory.getOne(RaceCalendar))
  .put(protect, authorize('admin'), factory.updateOne(RaceCalendar))
  .delete(protect, authorize('admin'), factory.deleteOne(RaceCalendar));

module.exports = router;
