import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  discordId: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  discriminator: { type: String, default: '0' },
  avatar: { type: String },
  email: { type: String },
  accessToken: { type: String },
  refreshToken: { type: String },
  role: { type: String, enum: ['member', 'premium', 'admin'], default: 'member' },
  balance: { type: Number, default: 0 },
  purchases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

userSchema.virtual('avatarURL').get(function () {
  if (this.avatar) {
    return `https://cdn.discordapp.com/avatars/${this.discordId}/${this.avatar}.png`;
  }
  return `https://cdn.discordapp.com/embed/avatars/${parseInt(this.discriminator) % 5}.png`;
});

userSchema.set('toJSON', { virtuals: true });

export default mongoose.model('User', userSchema);
