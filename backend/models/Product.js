import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  longDescription: { type: String },
  price: { type: Number, required: true },
  category: {
    type: String,
    enum: ['discord-bot', 'template', 'script', 'premium-access', 'tool'],
    required: true
  },
  badge: { type: String },
  icon: { type: String, default: '🤖' },
  features: [{ type: String }],
  commands: [{ type: String }],
  downloads: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  stock: { type: Number, default: -1 },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
  downloadUrl: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Product', productSchema);
