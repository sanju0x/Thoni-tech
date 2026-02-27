import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      background: 'var(--bg-secondary)',
      padding: '60px 0 30px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.4 }} className="grid-bg" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '48px' }}>
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: 36, height: 36,
                background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Zap size={18} color="white" fill="white" />
              </div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, background: 'linear-gradient(135deg, #fff 30%, var(--accent-bright))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                THONI TECH
              </span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7, maxWidth: 280 }}>
              Premium Discord bots, custom scripts, and community tools built for the next generation of developers.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              {[
                { icon: <Github size={16} />, href: '#' },
                { icon: <Twitter size={16} />, href: '#' },
                { icon: <MessageCircle size={16} />, href: '#' },
              ].map((social, i) => (
                <a key={i} href={social.href} style={{
                  width: 36, height: 36,
                  borderRadius: '8px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--text-secondary)',
                  transition: 'var(--transition)',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent-bright)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Shop', links: [{ label: 'Discord Bots', to: '/shop?category=discord-bot' }, { label: 'Websites', to: '/shop?category=website' }, { label: 'Scripts', to: '/shop?category=script' }, { label: 'Templates', to: '/shop?category=template' }] },
            { title: 'Community', links: [{ label: 'Discord Server', to: '#' }, { label: 'Leaderboard', to: '/community' }, { label: 'News', to: '/community' }, { label: 'Support', to: '#' }] },
            { title: 'Legal', links: [{ label: 'Terms of Service', to: '#' }, { label: 'Privacy Policy', to: '#' }, { label: 'Refund Policy', to: '#' }, { label: 'Cookie Policy', to: '#' }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ fontWeight: 700, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>
                {col.title}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {col.links.map((link) => (
                  <Link key={link.label} to={link.to} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', transition: 'var(--transition)' }}
                    onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="neon-line" style={{ marginBottom: '24px' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Thoni Tech. All rights reserved.
          </p>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Built with <span style={{ color: 'var(--pink)' }}>♥</span> by the Thoni team
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
