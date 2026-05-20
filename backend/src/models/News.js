const mongoose = require('mongoose');

const NewsSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  slug: { type: String, unique: true },
  content: { type: String, required: [true, 'Content is required'] },
  excerpt: { type: String },
  image: { type: String, default: '' },
  category: {
    type: String,
    enum: ['race', 'team', 'technical', 'driver', 'general'],
    default: 'general',
  },
  tags: [String],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  published: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

NewsSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now();
  }
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('News', NewsSchema);
