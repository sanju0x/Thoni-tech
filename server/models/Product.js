const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  category: {
    type: String,
    enum: ['discord-bot', 'website', 'script', 'template', 'service', 'other'],
    required: true,
  },
  tags: [{ type: String }],
  images: [{ type: String }],
  features: [{ type: String }],
  downloadUrl: { type: String },
  demoUrl: { type: String },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  sold: { type: Number, default: 0 },
  stock: { type: Number, default: -1 },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviews: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String },
    createdAt: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
