import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Users, Star, Code2, Bot, Globe, Layers } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { productsAPI } from '../utils/api';
import ProductCard from '../components/ProductCard';

const STATS = [
  { label: 'Discord Bots', value: '50+', color: 'var(--accent-bright)' },
  { label: 'Happy Customers', value: '2K+', color: 'var(--cyan)' },
  { label: 'Community Members', value: '5K+', color: 'var(--pink)' },
  { label: 'Products Sold', value: '10K+', color: 'var(--green)' },
];

const FEATURES = [
  { icon: <Bot size={22} />, title: 'Discord Bots', desc: 'Advanced bots with moderation, music, economy, and custom commands. Ready to deploy.', color: 'var(--accent)' },
  { icon: <Globe size={22} />, title: 'Web Templates', desc: 'Beautiful, responsive web templates for communities, portfolios, and SaaS products.', color: 'var(--cyan)' },
  { icon: <Code2 size={22} />, title: 'Custom Scripts', desc: 'Automation scripts, utility tools, and backend services built to save you hours of work.', color: 'var(--pink)' },
  { icon: <Shield size={22} />, title: 'Secure & Reliable', desc: 'All products go through rigorous testing. Your safety and privacy are our priority.', color: 'var(--green)' },
  { icon: <Zap size={22} />, title: 'Instant Delivery', desc: 'Purchase and download immediately. No waiting, no friction, just results.', color: '#fbbf24' },
  { icon: <Layers size={22} />, title: 'Regular Updates', desc: 'All products receive ongoing updates, bug fixes, and new features at no extra cost.', color: 'var(--accent-bright)' },
];

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 4,
  duration: Math.random() * 4 + 3,
}));

export default function Home() {
  const { user, login } = useAuth();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef(null);

  useEffect(() => {
    productsAPI.getFeatured().then(({ data }) => {
      setFeatured(data.products || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handler = (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', `${x}%`);
      el.style.setProperty('--my', `${y}%`);
    };
    el.addEventListener('mousemove', handler);
    return () => el.removeEventListener('mousemove', handler);
  }, []);

  return (
    <div className="page-container">
      <section ref={heroRef} style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 68,
      }}>
        <div className="grid-bg" />

        {PARTICLES.map((p) => (
          <div key={p.id} className="star" style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: p.id % 3 === 0 ? 'var(--accent)' : p.id % 3 === 1 ? 'var(--cyan)' : 'var(--pink)',
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            boxShadow: `0 0 ${p.size * 3}px currentColor`,
          }} />
        ))}

        <div style={{
          position: 'absolute',
          width: 600, height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          left: '50%', top: '50%',
          transform: 'translate(-50%, -60%)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 2, padding: '80px 24px' }}>
          <div className="section-label animate-fade-in">
            <Zap size={10} />
            Premium Community Platform
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.4rem, 6vw, 5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            marginBottom: '24px',
            animation: 'fadeIn 0.8s ease 0.1s both',
          }}>
            Build Something
            <br />
            <span className="gradient-text">Extraordinary</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--text-secondary)',
            maxWidth: 560,
            margin: '0 auto 40px',
            lineHeight: 1.7,
            animation: 'fadeIn 0.8s ease 0.2s both',
          }}>
            Premium Discord bots, custom scripts, and web templates crafted by the Thoni Tech community. Power up your server today.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeIn 0.8s ease 0.3s both' }}>
            <Link to="/shop" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 36px' }}>
              Explore Shop <ArrowRight size={18} />
            </Link>
            {!user && (
              <button onClick={login} className="btn-discord" style={{ fontSize: '1rem', padding: '14px 36px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
                </svg>
                Join Community
              </button>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '80px', animation: 'fadeIn 0.8s ease 0.4s both' }}>
            {STATS.map((stat) => (
              <div key={stat.label} className="glass" style={{ padding: '24px 16px', borderRadius: '16px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, color: stat.color, letterSpacing: '-0.02em' }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 0', position: 'relative' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <div className="section-label"><Star size={10} /> Why Thoni Tech</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '16px' }}>
              Everything You Need
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto' }}>
              From Discord automation to full-stack web solutions, we have the tools to take your project to the next level.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {FEATURES.map((f, i) => (
              <div key={f.title} className="card glass-hover" style={{ padding: '28px', animationDelay: `${i * 0.08}s` }}>
                <div style={{
                  width: 48, height: 48,
                  borderRadius: '12px',
                  background: `rgba(${f.color === 'var(--accent)' ? '99,102,241' : f.color === 'var(--cyan)' ? '34,211,238' : f.color === 'var(--pink)' ? '244,114,182' : f.color === 'var(--green)' ? '52,211,153' : '251,191,36'}, 0.15)`,
                  border: `1px solid ${f.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: f.color,
                  marginBottom: '16px',
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '8px' }}>{f.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {(featured.length > 0 || loading) && (
        <section style={{ padding: '40px 0 100px', position: 'relative' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
              <div>
                <div className="section-label"><Zap size={10} /> Top Picks</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>
                  Featured Products
                </h2>
              </div>
              <Link to="/shop" className="btn-secondary" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>
                View All <ArrowRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
                {Array.from({ length: 3 }, (_, i) => (
                  <div key={i} className="card" style={{ height: 360, background: 'var(--bg-card)' }}>
                    <div style={{ height: '100%', background: 'linear-gradient(90deg, var(--bg-card) 0%, var(--bg-elevated) 50%, var(--bg-card) 100%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
                {featured.map((p) => <ProductCard key={p._id} product={p} featured />)}
              </div>
            )}
          </div>
        </section>
      )}

      <section style={{ padding: '60px 0 100px' }}>
        <div className="container">
          <div style={{
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(34,211,238,0.08) 100%)',
            border: '1px solid var(--border-hover)',
            padding: '60px',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(99,102,241,0.1) 0%, transparent 70%)',
            }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🚀</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '16px' }}>
                Ready to Get Started?
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', maxWidth: 460, margin: '0 auto 32px', lineHeight: 1.7 }}>
                Join thousands of developers and community managers who trust Thoni Tech for their projects.
              </p>
              <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn-primary" style={{ fontSize: '1rem', padding: '14px 36px' }}>
                  Browse Shop <ArrowRight size={18} />
                </Link>
                {!user && (
                  <button onClick={login} className="btn-discord" style={{ fontSize: '1rem', padding: '14px 36px' }}>
                    Login with Discord
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
        @media (max-width: 900px) {
          section .container > div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; }
          section .container > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          section .container > div[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
          section div[style*="padding: '60px'"] { padding: 32px 20px !important; }
        }
      `}</style>
    </div>
  );
}
