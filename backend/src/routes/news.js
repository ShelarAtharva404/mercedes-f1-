const express = require('express');
const router = express.Router();
const News = require('../models/News');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(News)).post(protect, authorize('admin'), factory.createOne(News));
router.route('/:id')
  .get(factory.getOne(News))
  .put(protect, authorize('admin'), factory.updateOne(News))
  .delete(protect, authorize('admin'), factory.deleteOne(News));

module.exports = router;
