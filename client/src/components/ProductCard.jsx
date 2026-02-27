import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Check, ExternalLink } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CATEGORY_ICONS = {
  'discord-bot': '🤖',
  'website': '🌐',
  'script': '⚙️',
  'template': '🎨',
  'service': '🛠️',
  'other': '📦',
};

const CATEGORY_COLORS = {
  'discord-bot': 'badge-purple',
  'website': 'badge-cyan',
  'script': 'badge-green',
  'template': 'badge-pink',
  'service': 'badge-gold',
  'other': 'badge-purple',
};

export default function ProductCard({ product, featured = false }) {
  const { addItem, hasItem } = useCart();
  const inCart = hasItem(product._id);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={11} fill={i < Math.floor(rating) ? '#fbbf24' : 'none'} color="#fbbf24" />
    ));

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>
      {product.isFeatured && (
        <div style={{
          position: 'absolute', top: 12, left: 12, zIndex: 2,
          padding: '3px 10px',
          background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
          borderRadius: '100px',
          fontSize: '0.65rem',
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'white',
        }}>
          ★ Featured
        </div>
      )}

      <div style={{
        height: featured ? 160 : 140,
        background: `linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(34,211,238,0.08) 100%)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: featured ? '3.5rem' : '2.8rem',
        position: 'relative', overflow: 'hidden',
        borderBottom: '1px solid var(--border)',
      }}>
        <div style={{ position: 'absolute', inset: 0 }} className="grid-bg" />
        <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 0 20px rgba(99,102,241,0.5))' }}>
          {CATEGORY_ICONS[product.category] || '📦'}
        </span>
      </div>

      <div style={{ padding: '20px', flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className={`badge ${CATEGORY_COLORS[product.category]}`}>{product.category}</span>
          {product.sold > 0 && <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{product.sold} sold</span>}
        </div>

        <h3 style={{ fontWeight: 700, fontSize: featured ? '1.1rem' : '0.97rem', lineHeight: 1.3 }}>{product.name}</h3>

        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1 }}>
          {product.description.length > 100 ? product.description.slice(0, 100) + '…' : product.description}
        </p>

        {product.tags && product.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {product.tags.slice(0, 3).map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        )}

        {product.reviewCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div className="rating-stars" style={{ display: 'flex', gap: '1px' }}>{renderStars(product.rating)}</div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({product.reviewCount})</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
          <div>
            {product.originalPrice && product.originalPrice > product.price && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                ${product.originalPrice}
              </div>
            )}
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--accent-bright)' }}>
              ${product.price === 0 ? <span style={{ color: 'var(--green)' }}>FREE</span> : product.price}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to={`/shop/${product.slug}`} style={{
              width: 34, height: 34,
              borderRadius: '8px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--text-secondary)',
              transition: 'var(--transition)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
              <ExternalLink size={14} />
            </Link>
            <button
              onClick={() => addItem(product)}
              disabled={inCart}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '0 14px', height: 34,
                borderRadius: '8px',
                background: inCart ? 'rgba(52,211,153,0.15)' : 'var(--accent)',
                color: inCart ? 'var(--green)' : 'white',
                border: inCart ? '1px solid rgba(52,211,153,0.3)' : 'none',
                fontSize: '0.8rem',
                fontWeight: 600,
                transition: 'var(--transition)',
                cursor: inCart ? 'default' : 'pointer',
              }}
              onMouseEnter={e => { if (!inCart) e.currentTarget.style.background = '#4f46e5'; }}
              onMouseLeave={e => { if (!inCart) e.currentTarget.style.background = 'var(--accent)'; }}>
              {inCart ? <><Check size={13} /> Added</> : <><ShoppingCart size={13} /> Add</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
