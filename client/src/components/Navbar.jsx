import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Zap, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const DiscordIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
  </svg>
);

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Community', to: '/community' },
  { label: 'Dashboard', to: '/dashboard', auth: true },
];

export default function Navbar() {
  const { user, login, logout } = useAuth();
  const { count, setIsOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const avatarUrl = user?.avatarURL || `https://cdn.discordapp.com/embed/avatars/0.png`;

  return (
    <nav className={`navbar glass ${scrolled ? 'scrolled-header' : ''}`} style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      padding: '0 24px',
      height: '68px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid var(--border)',
      transition: 'var(--transition)',
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
          borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Zap size={18} color="white" fill="white" />
        </div>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
          background: 'linear-gradient(135deg, #fff 30%, var(--accent-bright))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          THONI<span style={{ color: 'var(--accent)' }}>.</span>TECH
        </span>
      </Link>

      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }} className="nav-links-desktop">
        {navLinks.filter(l => !l.auth || user).map((link) => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: location.pathname === link.to ? 'var(--accent-bright)' : 'var(--text-secondary)',
              background: location.pathname === link.to ? 'rgba(99,102,241,0.1)' : 'transparent',
              transition: 'var(--transition)',
              letterSpacing: '0.02em',
            }}
            onMouseEnter={e => { if (location.pathname !== link.to) e.target.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { if (location.pathname !== link.to) e.target.style.color = 'var(--text-secondary)'; }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          onClick={() => setIsOpen(true)}
          style={{
            position: 'relative',
            width: 40, height: 40,
            borderRadius: '10px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-secondary)',
            transition: 'var(--transition)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
        >
          <ShoppingCart size={17} />
          {count > 0 && (
            <span style={{
              position: 'absolute',
              top: -6, right: -6,
              width: 18, height: 18,
              borderRadius: '50%',
              background: 'var(--accent)',
              color: 'white',
              fontSize: '0.65rem',
              fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{count}</span>
          )}
        </button>

        {user ? (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '6px 12px 6px 6px',
                borderRadius: '10px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
                color: 'var(--text-primary)',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <img src={avatarUrl} alt={user.username} style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user.username}
              </span>
              <ChevronDown size={14} style={{ opacity: 0.6 }} />
            </button>

            {profileOpen && (
              <div className="glass" style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                width: 200,
                borderRadius: '12px',
                overflow: 'hidden',
                animation: 'fadeIn 0.2s ease',
                zIndex: 100,
              }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Signed in as</div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.username}</div>
                </div>
                <Link to="/dashboard" style={{ display: 'block', padding: '10px 16px', fontSize: '0.87rem', color: 'var(--text-secondary)', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.target.style.background = 'rgba(99,102,241,0.1)'; e.target.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={e => { e.target.style.background = ''; e.target.style.color = 'var(--text-secondary)'; }}>
                  Dashboard
                </Link>
                <Link to="/orders" style={{ display: 'block', padding: '10px 16px', fontSize: '0.87rem', color: 'var(--text-secondary)', transition: 'var(--transition)' }}
                  onMouseEnter={e => { e.target.style.background = 'rgba(99,102,241,0.1)'; e.target.style.color = 'var(--text-primary)'; }}
                  onMouseLeave={e => { e.target.style.background = ''; e.target.style.color = 'var(--text-secondary)'; }}>
                  My Orders
                </Link>
                <button onClick={logout} style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 16px', fontSize: '0.87rem', color: '#ef4444', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.target.style.background = 'rgba(239,68,68,0.1)'}
                  onMouseLeave={e => e.target.style.background = ''}>
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <button onClick={login} className="btn-discord" style={{ padding: '8px 20px', fontSize: '0.85rem' }}>
            <DiscordIcon />
            Login
          </button>
        )}

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', color: 'var(--text-primary)', padding: '4px' }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .menu-btn { display: flex !important; }
        }
      `}</style>

      {menuOpen && (
        <div className="glass" style={{
          position: 'fixed', top: 68, left: 0, right: 0,
          padding: '16px',
          animation: 'fadeIn 0.2s ease',
          borderTop: '1px solid var(--border)',
          zIndex: 999,
        }}>
          {navLinks.filter(l => !l.auth || user).map((link) => (
            <Link key={link.to} to={link.to} style={{ display: 'block', padding: '12px 16px', fontSize: '1rem', fontWeight: 500, color: location.pathname === link.to ? 'var(--accent-bright)' : 'var(--text-secondary)', borderRadius: '8px' }}>
              {link.label}
            </Link>
          ))}
          {!user && (
            <button onClick={login} className="btn-discord" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
              <DiscordIcon /> Login with Discord
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
