import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'completed', 'refunded'], default: 'completed' },
  paymentMethod: { type: String, default: 'balance' },
  transactionId: { type: String, unique: true }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
