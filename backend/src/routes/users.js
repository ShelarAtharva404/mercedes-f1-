// users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const factory = require('../controllers/factory');

router.use(protect, authorize('admin'));
router.route('/').get(factory.getAll(User));
router.route('/:id')
  .get(factory.getOne(User))
  .put(factory.updateOne(User))
  .delete(factory.deleteOne(User));

module.exports = router;
