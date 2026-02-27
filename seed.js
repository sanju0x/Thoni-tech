require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./server/models/Product');

const PRODUCTS = [
  {
    name: 'ProtectBot Pro',
    slug: 'protectbot-pro',
    description: 'Advanced moderation with AI-powered spam detection, raid protection, and auto-roles.',
    longDescription: 'ProtectBot Pro is the ultimate Discord moderation solution. Powered by AI, it detects and removes spam, neutralizes raids, automatically assigns roles, and keeps your server safe 24/7. Includes a full dashboard and logging system.',
    price: 9.99,
    originalPrice: 14.99,
    category: 'discord-bot',
    tags: ['moderation', 'ai', 'protection', 'anti-raid'],
    features: ['AI Spam Detection', 'Raid Protection', 'Auto-Roles', 'Advanced Logging', 'Custom Rules', 'Dashboard Access', '24/7 Uptime', 'Lifetime Updates'],
    rating: 4.8,
    reviewCount: 124,
    sold: 450,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'EchoBot Music',
    slug: 'echobot-music',
    description: 'High-quality music bot with 50+ commands, playlist support, and 24/7 uptime.',
    longDescription: 'EchoBot brings crystal-clear music streaming to your Discord server. Supports YouTube, Spotify, and SoundCloud with 50+ control commands, filters, and dedicated 24/7 uptime.',
    price: 14.99,
    category: 'discord-bot',
    tags: ['music', 'playlist', '24/7', 'spotify', 'youtube'],
    features: ['YouTube & Spotify Support', '50+ Commands', 'Custom Playlists', 'Audio Filters', '24/7 Uptime', 'Queue Management', 'Lyrics Display', 'Volume Control'],
    rating: 4.5,
    reviewCount: 89,
    sold: 320,
    isFeatured: false,
    isActive: true,
  },
  {
    name: 'SkyPanel Dashboard',
    slug: 'skypanel-dashboard',
    description: 'Full-featured web dashboard for Discord server management and analytics.',
    longDescription: 'SkyPanel gives you a powerful web dashboard to manage every aspect of your Discord server. View analytics, manage bots, configure roles, and monitor members from one beautiful interface.',
    price: 0,
    category: 'website',
    tags: ['dashboard', 'analytics', 'management', 'free'],
    features: ['Server Analytics', 'Member Management', 'Role Management', 'Bot Configuration', 'Responsive Design', 'Dark Mode', 'Free Forever', 'Open Source'],
    rating: 4.6,
    reviewCount: 78,
    sold: 180,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'NexusBot Economy',
    slug: 'nexusbot-economy',
    description: 'Complete economy system with shops, gambling, jobs, and custom currency.',
    longDescription: 'NexusBot Economy transforms your Discord server into a fully interactive economy. Members can earn, spend, trade, and compete with a rich set of commands and games.',
    price: 24.99,
    originalPrice: 34.99,
    category: 'discord-bot',
    tags: ['economy', 'currency', 'shop', 'gambling', 'jobs'],
    features: ['Custom Currency', 'Item Shops', 'Gambling Games', 'Job System', 'Leaderboards', 'Trade System', 'Heist Events', 'Daily Rewards'],
    rating: 4.9,
    reviewCount: 201,
    sold: 780,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'OmniBot All-in-One',
    slug: 'omnibot-all-in-one',
    description: 'The ultimate all-in-one bot combining moderation, economy, music, and fun.',
    longDescription: 'OmniBot replaces every other bot you need. Full moderation suite, economy system, music player, leveling, fun commands, and more — all in a single, powerful bot.',
    price: 34.99,
    originalPrice: 49.99,
    category: 'discord-bot',
    tags: ['all-in-one', 'multipurpose', 'moderation', 'economy', 'music'],
    features: ['Full Moderation', 'Economy System', 'Music Player', 'Leveling System', '200+ Commands', 'Custom Prefix', 'Dashboard', 'Priority Support'],
    rating: 4.8,
    reviewCount: 312,
    sold: 890,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'CyberPanel Web Template',
    slug: 'cyberpanel-web-template',
    description: 'Stunning cyberpunk-themed website template for Discord communities.',
    longDescription: 'A fully responsive, animated cyberpunk-aesthetic website template perfect for gaming communities, Discord servers, and tech-focused groups. Built with React and Tailwind.',
    price: 19.99,
    originalPrice: 29.99,
    category: 'template',
    tags: ['template', 'cyberpunk', 'react', 'responsive'],
    features: ['Cyberpunk Aesthetic', 'Fully Responsive', 'React + Tailwind', 'Animation Ready', 'Dark Theme', 'Discord Integration', 'Bot Status Page', '5 Color Schemes'],
    rating: 4.9,
    reviewCount: 89,
    sold: 340,
    isFeatured: false,
    isActive: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/thonitech');
    console.log('✅ Connected to MongoDB');

    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    const products = await Product.insertMany(PRODUCTS);
    console.log(`✅ Seeded ${products.length} products`);

    await mongoose.disconnect();
    console.log('✅ Done! Database seeded successfully.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
}

seed();
