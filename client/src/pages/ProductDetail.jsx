import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingCart, Check, ExternalLink, Shield, Zap } from 'lucide-react';
import { productsAPI } from '../utils/api';
import { useCart } from '../context/CartContext';

const CATEGORY_ICONS = { 'discord-bot': '🤖', 'website': '🌐', 'script': '⚙️', 'template': '🎨', 'service': '🛠️', 'other': '📦' };

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addItem, hasItem } = useCart();

  useEffect(() => {
    productsAPI.getOne(slug)
      .then(({ data }) => setProduct(data.product))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 68 }}>
      <div style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
    </div>
  );

  if (!product) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 68, gap: '16px' }}>
      <div style={{ fontSize: '4rem' }}>🔍</div>
      <h2 style={{ color: 'var(--text-secondary)' }}>Product not found</h2>
      <Link to="/shop" className="btn-primary">Back to Shop</Link>
    </div>
  );

  const inCart = hasItem(product._id);

  return (
    <div className="page-container" style={{ paddingTop: 68 }}>
      <div className="container" style={{ padding: '40px 24px' }}>
        <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '0.88rem', transition: 'var(--transition)' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
          <ArrowLeft size={16} /> Back to Shop
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px', alignItems: 'start' }}>
          <div>
            <div style={{
              height: 240,
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(34,211,238,0.08) 100%)',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '5rem',
              marginBottom: '32px',
              position: 'relative', overflow: 'hidden',
            }}>
              <div className="grid-bg" />
              <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 0 30px rgba(99,102,241,0.6))' }}>
                {CATEGORY_ICONS[product.category] || '📦'}
              </span>
              {product.isFeatured && (
                <div style={{ position: 'absolute', top: 16, left: 16, padding: '4px 14px', background: 'linear-gradient(135deg, var(--accent), var(--cyan))', borderRadius: '100px', fontSize: '0.72rem', fontWeight: 700, color: 'white', letterSpacing: '0.08em' }}>
                  ★ Featured
                </div>
              )}
            </div>

            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '12px' }}>
              {product.name}
            </h1>

            {product.reviewCount > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(product.rating) ? '#fbbf24' : 'none'} color="#fbbf24" />
                  ))}
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{product.rating?.toFixed(1)} ({product.reviewCount} reviews)</span>
              </div>
            )}

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '28px' }}>
              {product.longDescription || product.description}
            </p>

            {product.features && product.features.length > 0 && (
              <div style={{ marginBottom: '28px' }}>
                <h3 style={{ fontWeight: 700, marginBottom: '16px', fontSize: '1rem' }}>Features</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {product.features.map((f, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                      <Check size={14} color="var(--green)" style={{ flexShrink: 0 }} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.tags && product.tags.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {product.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            )}
          </div>

          <div style={{ position: 'sticky', top: '90px' }}>
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ marginBottom: '20px' }}>
                {product.originalPrice && product.originalPrice > product.price && (
                  <div style={{ fontSize: '1rem', color: 'var(--text-muted)', textDecoration: 'line-through', marginBottom: '4px' }}>
                    ${product.originalPrice}
                  </div>
                )}
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5rem', color: product.price === 0 ? 'var(--green)' : 'var(--accent-bright)', letterSpacing: '-0.02em' }}>
                  {product.price === 0 ? 'FREE' : `$${product.price}`}
                </div>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="badge badge-pink" style={{ marginTop: '6px' }}>
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                )}
              </div>

              <button
                onClick={() => addItem(product)}
                disabled={inCart}
                className={inCart ? '' : 'btn-primary'}
                style={{
                  width: '100%',
                  justifyContent: 'center',
                  padding: '14px',
                  fontSize: '0.95rem',
                  marginBottom: '12px',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: inCart ? 'rgba(52,211,153,0.15)' : undefined,
                  color: inCart ? 'var(--green)' : undefined,
                  border: inCart ? '1px solid rgba(52,211,153,0.3)' : undefined,
                  borderRadius: inCart ? '12px' : undefined,
                  cursor: inCart ? 'default' : undefined,
                }}>
                {inCart ? <><Check size={17} /> Added to Cart</> : <><ShoppingCart size={17} /> Add to Cart</>}
              </button>

              {product.demoUrl && (
                <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', width: '100%', padding: '12px' }}>
                  <ExternalLink size={15} /> View Demo
                </a>
              )}

              <div className="neon-line" style={{ margin: '20px 0' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { icon: <Shield size={14} />, text: 'Secure Purchase' },
                  { icon: <Zap size={14} />, text: 'Instant Delivery' },
                  { icon: <Star size={14} />, text: 'Lifetime Updates' },
                ].map(item => (
                  <div key={item.text} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                    <span style={{ color: 'var(--accent-bright)' }}>{item.icon}</span>
                    {item.text}
                  </div>
                ))}
              </div>

              {product.sold > 0 && (
                <div style={{ marginTop: '16px', padding: '10px 14px', background: 'rgba(52,211,153,0.08)', borderRadius: '8px', border: '1px solid rgba(52,211,153,0.2)', fontSize: '0.8rem', color: 'var(--green)', textAlign: 'center' }}>
                  🔥 {product.sold} people have purchased this
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .container > div[style*="grid-template-columns: '1fr 360px'"] { grid-template-columns: 1fr !important; }
          .container > div[style*="grid-template-columns: '1fr 360px'"] > div:last-child { position: relative !important; top: 0 !important; }
        }
      `}</style>
    </div>
  );
}
