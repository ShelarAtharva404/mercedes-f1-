const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.route('/').get(factory.getAll(Product)).post(protect, authorize('admin'), factory.createOne(Product));
router.route('/:id')
  .get(factory.getOne(Product))
  .put(protect, authorize('admin'), factory.updateOne(Product))
  .delete(protect, authorize('admin'), factory.deleteOne(Product));

module.exports = router;
