const express = require('express');
const router = express.Router();
const History = require('../models/History');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(History)).post(protect, authorize('admin'), factory.createOne(History));
router.route('/:id')
  .get(factory.getOne(History))
  .put(protect, authorize('admin'), factory.updateOne(History))
  .delete(protect, authorize('admin'), factory.deleteOne(History));

module.exports = router;
