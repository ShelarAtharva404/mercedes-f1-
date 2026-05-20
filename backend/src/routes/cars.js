const express = require('express');
const router = express.Router();
const Car = require('../models/Car');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(Car)).post(protect, authorize('admin'), factory.createOne(Car));
router.route('/:id')
  .get(factory.getOne(Car))
  .put(protect, authorize('admin'), factory.updateOne(Car))
  .delete(protect, authorize('admin'), factory.deleteOne(Car));

module.exports = router;
