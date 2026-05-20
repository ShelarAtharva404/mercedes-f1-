const express = require('express');
const router = express.Router();
const Driver = require('../models/Driver');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(Driver)).post(protect, authorize('admin'), factory.createOne(Driver));
router.route('/:id')
  .get(factory.getOne(Driver))
  .put(protect, authorize('admin'), factory.updateOne(Driver))
  .delete(protect, authorize('admin'), factory.deleteOne(Driver));

module.exports = router;
