import React, { useState, useEffect, useCallback } from 'react';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { productsAPI } from '../utils/api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { value: 'all', label: 'All Products', emoji: '🏪' },
  { value: 'discord-bot', label: 'Discord Bots', emoji: '🤖' },
  { value: 'website', label: 'Websites', emoji: '🌐' },
  { value: 'script', label: 'Scripts', emoji: '⚙️' },
  { value: 'template', label: 'Templates', emoji: '🎨' },
  { value: 'service', label: 'Services', emoji: '🛠️' },
];

const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest First' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: '-rating', label: 'Top Rated' },
  { value: '-sold', label: 'Best Selling' },
];

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [page, setPage] = useState(1);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [showFilters, setShowFilters] = useState(false);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { category, sort, page, limit: 12 };
      if (search) params.search = search;
      const { data } = await productsAPI.getAll(params);
      setProducts(data.products || []);
      setTotal(data.total || 0);
      setPages(data.pages || 1);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const clearSearch = () => {
    setSearch('');
    setSearchInput('');
    setPage(1);
  };

  const MOCK_PRODUCTS = Array.from({ length: 12 }, (_, i) => ({
    _id: `mock-${i}`,
    name: ['ProtectBot Pro', 'EchoBot Music', 'SkyPanel Dashboard', 'NexusBot Economy', 'AuraBot Utility', 'RiftBot Leveling', 'CyberPanel Web', 'OmniBot All-in-One', 'FluxScript Auto', 'StarBot Events', 'CoreWeb Template', 'PulseBot Logger'][i],
    slug: `product-${i}`,
    description: ['Advanced moderation with AI-powered spam detection, raid protection, and auto-roles.', 'High-quality music bot with 50+ commands, playlist support, and 24/7 uptime.', 'Full-featured web dashboard for your Discord server management.', 'Complete economy system with shops, gambling, and custom currency.', 'Multipurpose utility bot with translation, weather, and image tools.', 'XP and leveling system with leaderboards and role rewards.', 'Customizable web template for cyberpunk aesthetic communities.', 'All-in-one bot combining moderation, fun, economy, and music.', 'Automation scripts for server management and maintenance.', 'Event management bot with RSVP, reminders, and notifications.', 'Modern, responsive template perfect for tech communities.', 'Advanced logging bot with detailed audit trails.'][i],
    price: [9.99, 14.99, 0, 24.99, 4.99, 12.99, 19.99, 34.99, 7.99, 9.99, 29.99, 8.99][i],
    originalPrice: [14.99, null, null, 34.99, null, null, 29.99, 49.99, null, null, 39.99, null][i],
    category: ['discord-bot', 'discord-bot', 'website', 'discord-bot', 'discord-bot', 'discord-bot', 'website', 'discord-bot', 'script', 'discord-bot', 'template', 'discord-bot'][i],
    tags: [['moderation', 'ai', 'protection'], ['music', 'playlist', '24/7'], ['dashboard', 'web', 'management'], ['economy', 'currency', 'shop'], ['utility', 'fun', 'tools'], ['leveling', 'xp', 'roles'], ['template', 'cyberpunk'], ['all-in-one', 'multipurpose'], ['automation', 'scripts'], ['events', 'rsvp'], ['template', 'responsive'], ['logging', 'audit']][i],
    rating: [4.8, 4.5, 0, 4.9, 4.2, 4.7, 4.6, 4.8, 4.1, 4.4, 4.9, 4.3][i],
    reviewCount: [124, 89, 0, 201, 45, 167, 78, 312, 23, 56, 89, 34][i],
    sold: [450, 320, 180, 780, 120, 560, 230, 890, 67, 145, 340, 98][i],
    isFeatured: [true, false, true, true, false, false, false, true, false, false, false, false][i],
    isActive: true,
    images: [],
  }));

  const displayProducts = products.length > 0 ? products : MOCK_PRODUCTS.filter(p =>
    (category === 'all' || p.category === category) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="page-container" style={{ paddingTop: 68 }}>
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '40px 0 30px', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-bg" style={{ opacity: 0.5 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">🏪 Shop</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
            Browse Products
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            {total > 0 ? `${total} products available` : `Explore our collection of premium Discord bots and tools`}
          </p>

          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '12px', maxWidth: 540 }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                className="input-field"
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
                style={{ paddingLeft: 42, paddingRight: search ? 40 : 16 }}
              />
              {search && (
                <button type="button" onClick={clearSearch} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                  <X size={14} />
                </button>
              )}
            </div>
            <button type="submit" className="btn-primary" style={{ padding: '12px 20px' }}>
              Search
            </button>
            <button type="button" onClick={() => setShowFilters(!showFilters)} className="btn-secondary" style={{ padding: '12px 16px' }}>
              <SlidersHorizontal size={16} />
            </button>
          </form>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px', alignItems: 'center' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.value}
              onClick={() => { setCategory(cat.value); setPage(1); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '8px 16px',
                borderRadius: '100px',
                border: `1px solid ${category === cat.value ? 'var(--accent)' : 'var(--border)'}`,
                background: category === cat.value ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: category === cat.value ? 'var(--accent-bright)' : 'var(--text-secondary)',
                fontSize: '0.85rem',
                fontWeight: category === cat.value ? 600 : 400,
                transition: 'var(--transition)',
                cursor: 'pointer',
              }}
              onMouseEnter={e => { if (category !== cat.value) e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
              onMouseLeave={e => { if (category !== cat.value) e.currentTarget.style.borderColor = 'var(--border)'; }}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}

          <select
            value={sort}
            onChange={e => { setSort(e.target.value); setPage(1); }}
            className="input-field"
            style={{ marginLeft: 'auto', width: 'auto', padding: '8px 14px', fontSize: '0.85rem' }}
          >
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="card" style={{ height: 380 }}>
                <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--bg-card) 0%, var(--bg-elevated) 50%, var(--bg-card) 100%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
              </div>
            ))}
          </div>
        ) : displayProducts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ marginBottom: '8px', color: 'var(--text-secondary)' }}>No products found</h3>
            <p style={{ fontSize: '0.9rem' }}>Try adjusting your search or filters</p>
            <button onClick={clearSearch} className="btn-secondary" style={{ marginTop: '20px', fontSize: '0.85rem' }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {displayProducts.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}

        {pages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '48px' }}>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary" style={{ padding: '8px 12px', opacity: page === 1 ? 0.4 : 1 }}>
              <ChevronLeft size={16} />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
              <button
                key={n}
                onClick={() => setPage(n)}
                style={{
                  width: 36, height: 36,
                  borderRadius: '8px',
                  border: `1px solid ${n === page ? 'var(--accent)' : 'var(--border)'}`,
                  background: n === page ? 'rgba(99,102,241,0.15)' : 'transparent',
                  color: n === page ? 'var(--accent-bright)' : 'var(--text-secondary)',
                  fontSize: '0.88rem',
                  fontWeight: n === page ? 700 : 400,
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                }}
              >
                {n}
              </button>
            ))}
            <button onClick={() => setPage(p => Math.min(pages, p + 1))} disabled={page === pages} className="btn-secondary" style={{ padding: '8px 12px', opacity: page === pages ? 0.4 : 1 }}>
              <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
      `}</style>
    </div>
  );
}
