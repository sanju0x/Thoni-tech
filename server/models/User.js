const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  discordId: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  discriminator: { type: String },
  avatar: { type: String },
  email: { type: String },
  accessToken: { type: String },
  role: { type: String, enum: ['user', 'admin', 'moderator'], default: 'user' },
  balance: { type: Number, default: 0 },
  purchases: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
  joinedAt: { type: Date, default: Date.now },
  bio: { type: String, default: '' },
  badges: [{ type: String }],
}, { timestamps: true });

userSchema.virtual('avatarURL').get(function () {
  if (this.avatar) {
    return `https://cdn.discordapp.com/avatars/${this.discordId}/${this.avatar}.png`;
  }
  return `https://cdn.discordapp.com/embed/avatars/${parseInt(this.discriminator || 0) % 5}.png`;
});

userSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('User', userSchema);
