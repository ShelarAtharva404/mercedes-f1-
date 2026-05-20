const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Product name is required'], trim: true },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['clothing', 'accessories', 'toys', 'collectibles', 'headwear', 'footwear'],
  },
  price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
  originalPrice: { type: Number },
  stock: { type: Number, required: [true, 'Stock is required'], min: [0, 'Stock cannot be negative'], default: 0 },
  image: { type: String, default: '' },
  images: [String],
  description: { type: String, required: [true, 'Description is required'] },
  sizes: [String],
  colors: [String],
  tags: [String],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  numReviews: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Product', ProductSchema);
