// scoreboard.js
const express = require('express');
const router = express.Router();
const Scoreboard = require('../models/Scoreboard');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(Scoreboard)).post(protect, authorize('admin'), factory.createOne(Scoreboard));
router.route('/:id')
  .get(factory.getOne(Scoreboard))
  .put(protect, authorize('admin'), factory.updateOne(Scoreboard))
  .delete(protect, authorize('admin'), factory.deleteOne(Scoreboard));

module.exports = router;
