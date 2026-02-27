import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';
import useAuthStore from '../context/authStore';
import './Shop.css';

const MOCK_PRODUCTS = [
  {
    _id: '1',
    name: 'Guardian Bot',
    description: 'Advanced Discord moderation with AI-powered spam detection, auto-mod, and detailed logging.',
    price: 0,
    category: 'discord-bot',
    icon: '🛡️',
    badge: 'Free',
    features: ['Auto moderation', 'Spam detection', 'Detailed logs', 'Custom filters'],
    downloads: 4821,
    rating: 4.9,
    reviews: 342,
    isFeatured: true
  },
  {
    _id: '2',
    name: 'Economy Pro Bot',
    description: 'Full-featured economy system with shops, gambling, leaderboards, and custom currency for your server.',
    price: 9.99,
    category: 'discord-bot',
    icon: '💰',
    badge: 'Premium',
    features: ['Custom currency', 'Shop system', 'Gambling games', 'Leaderboards', 'Inventory'],
    downloads: 2341,
    rating: 4.8,
    reviews: 189,
    isFeatured: true
  },
  {
    _id: '3',
    name: 'MusicMaster Ultra',
    description: 'Crystal-clear music playback from YouTube, Spotify, SoundCloud. Queue management and DJ roles.',
    price: 14.99,
    category: 'discord-bot',
    icon: '🎵',
    badge: 'Popular',
    features: ['Multi-source audio', 'Queue system', 'DJ roles', 'Lyrics support', '24/7 mode'],
    downloads: 6789,
    rating: 4.7,
    reviews: 521
  },
  {
    _id: '4',
    name: 'Dashboard Template',
    description: 'Modern admin dashboard built with React + Tailwind. Dark mode, charts, analytics, responsive.',
    price: 19.99,
    category: 'template',
    icon: '📊',
    badge: 'Hot',
    features: ['React 18', 'Dark/light mode', 'Charts', 'Auth ready', 'Responsive'],
    downloads: 1203,
    rating: 5.0,
    reviews: 87
  },
  {
    _id: '5',
    name: 'Level Up Bot',
    description: 'XP and leveling system with custom roles, level cards, rank commands and configurable multipliers.',
    price: 4.99,
    category: 'discord-bot',
    icon: '⬆️',
    badge: 'New',
    features: ['XP system', 'Level roles', 'Rank cards', 'Leaderboard', 'Configurable'],
    downloads: 891,
    rating: 4.6,
    reviews: 64
  },
  {
    _id: '6',
    name: 'Landing Page Kit',
    description: 'Convert visitors to users with this high-converting SaaS landing page kit. 10+ sections, animated.',
    price: 29.99,
    category: 'template',
    icon: '🚀',
    badge: 'Sale',
    features: ['10+ sections', 'Animations', 'SEO ready', 'Fast loading', 'CMS ready'],
    downloads: 432,
    rating: 4.8,
    reviews: 41
  },
  {
    _id: '7',
    name: 'Auto Backup Script',
    description: 'Automatic database and file backup script. Supports AWS S3, Google Drive, and FTP destinations.',
    price: 7.99,
    category: 'script',
    icon: '💾',
    badge: '',
    features: ['Multi-destination', 'Scheduled', 'Compression', 'Encryption', 'Notifications'],
    downloads: 1567,
    rating: 4.7,
    reviews: 112
  },
  {
    _id: '8',
    name: 'Ticket System Bot',
    description: 'Professional support ticket system with categories, transcripts, staff assignments, and priority levels.',
    price: 12.99,
    category: 'discord-bot',
    icon: '🎫',
    badge: '',
    features: ['Categories', 'Transcripts', 'Staff roles', 'Priorities', 'Stats'],
    downloads: 3421,
    rating: 4.9,
    reviews: 278
  },
];

const CATEGORIES = [
  { value: 'all', label: 'All Products', icon: '🏪' },
  { value: 'discord-bot', label: 'Discord Bots', icon: '🤖' },
  { value: 'template', label: 'Templates', icon: '🎨' },
  { value: 'script', label: 'Scripts', icon: '⚙️' },
  { value: 'premium-access', label: 'Premium Access', icon: '⭐' },
];

const ProductCard = ({ product }) => {
  const { user } = useAuthStore();
  const [adding, setAdding] = useState(false);

  const badgeClass = {
    Free: 'badge-green', Premium: 'badge-accent', Popular: 'badge-cyan',
    Hot: 'badge-orange', New: 'badge-cyan', Sale: 'badge-orange'
  }[product.badge] || 'badge-accent';

  const handlePurchase = async () => {
    if (!user) {
      toast.error('Please login with Discord first!');
      return;
    }
    if (product.price === 0) {
      toast.success('Downloading for free!');
      return;
    }
    setAdding(true);
    try {
      await api.post(`/products/${product._id}/purchase`);
      toast.success('Purchase successful!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Purchase failed');
    } finally {
      setAdding(false);
    }
  };

  return (
    <motion.div
      className="product-card card"
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="product-header">
        <div className="product-icon-wrap">
          <span className="product-icon">{product.icon}</span>
        </div>
        {product.badge && (
          <span className={`badge ${badgeClass}`}>{product.badge}</span>
        )}
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="product-features">
          {product.features.slice(0, 3).map(f => (
            <span key={f} className="feature-tag">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {f}
            </span>
          ))}
          {product.features.length > 3 && (
            <span className="feature-tag-more">+{product.features.length - 3} more</span>
          )}
        </div>
      </div>

      <div className="product-footer">
        <div className="product-meta">
          <div className="product-rating">
            <span className="star">★</span>
            <span>{product.rating}</span>
            <span className="review-count">({product.reviews})</span>
          </div>
          <div className="product-downloads">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>
            </svg>
            {product.downloads.toLocaleString()}
          </div>
        </div>

        <div className="product-purchase">
          <div className="product-price">
            {product.price === 0 ? (
              <span className="price-free">Free</span>
            ) : (
              <span className="price">${product.price}</span>
            )}
          </div>
          <motion.button
            className="buy-btn"
            onClick={handlePurchase}
            disabled={adding}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {adding ? '...' : product.price === 0 ? 'Download' : 'Purchase'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  const filtered = products.filter(p => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }).sort((a, b) => {
    if (sort === 'popular') return b.downloads - a.downloads;
    if (sort === 'rating') return b.rating - a.rating;
    if (sort === 'price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price - a.price;
    return 0;
  });

  return (
    <div className="shop-page">
      <div className="noise-bg" />

      <div className="shop-hero">
        <div className="shop-hero-orb" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="badge badge-accent">Marketplace</span>
            <h1 className="shop-title">Premium <span className="gradient-text">Products</span></h1>
            <p className="shop-subtitle">Battle-tested tools for Discord servers, web projects, and automation.</p>
          </motion.div>
        </div>
      </div>

      <div className="shop-main container">
        <div className="shop-controls">
          <div className="search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <select
            className="sort-select"
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Top Rated</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        <div className="category-tabs">
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat.value}
              className={`category-tab ${activeCategory === cat.value ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.value)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {cat.icon} {cat.label}
              {activeCategory === cat.value && (
                <motion.div className="tab-active-bg" layoutId="tab-bg" />
              )}
            </motion.button>
          ))}
        </div>

        <div className="results-info">
          <span>{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</span>
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div className="products-grid" layout>
            {filtered.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="empty-icon">🔍</span>
            <h3>No products found</h3>
            <p>Try a different search term or category</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
