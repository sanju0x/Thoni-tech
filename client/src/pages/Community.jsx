import React, { useEffect, useState } from 'react';
import { Users, Trophy, MessageCircle, Zap, ExternalLink } from 'lucide-react';
import { usersAPI } from '../utils/api';

const MOCK_LEADERBOARD = Array.from({ length: 10 }, (_, i) => ({
  _id: `user-${i}`,
  username: ['NexusKing', 'StarForge', 'CyberVoid', 'QuantumByte', 'VoidHunter', 'TechWizard', 'CodeBlaze', 'DataStream', 'ByteRider', 'FluxCore'][i],
  discordId: `${Math.floor(Math.random() * 9e17)}`,
  balance: [4200, 3800, 3100, 2700, 2400, 2100, 1900, 1600, 1400, 1200][i],
  role: i === 0 ? 'admin' : i < 3 ? 'moderator' : 'user',
  badges: i < 3 ? ['⭐', '🏆'] : i < 6 ? ['⭐'] : [],
}));

const ANNOUNCEMENTS = [
  { id: 1, title: 'New Bot Released: ProtectBot v3.0', date: '2024-01-15', tag: 'Release', emoji: '🚀', content: 'Major update with AI-powered moderation, improved performance, and 20 new commands. Download now in the shop!' },
  { id: 2, title: 'Community Discord Server Launch', date: '2024-01-10', tag: 'Community', emoji: '🎉', content: 'Join our official Discord server to get support, share feedback, and connect with 5000+ members.' },
  { id: 3, title: 'Winter Sale – Up to 40% Off', date: '2024-01-05', tag: 'Sale', emoji: '❄️', content: 'Save big on our entire catalog this winter. Deals available until the end of January.' },
  { id: 4, title: 'New Template Collection Arriving Soon', date: '2023-12-28', tag: 'Preview', emoji: '🎨', content: 'Sneak peek at our upcoming cyberpunk and futuristic web template collection. Stay tuned!' },
];

const TAG_COLORS = { Release: 'badge-cyan', Community: 'badge-purple', Sale: 'badge-pink', Preview: 'badge-gold' };

export default function Community() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    usersAPI.leaderboard()
      .then(({ data }) => setLeaderboard(data.users && data.users.length > 0 ? data.users : MOCK_LEADERBOARD))
      .catch(() => setLeaderboard(MOCK_LEADERBOARD))
      .finally(() => setLoading(false));
  }, []);

  const RANK_STYLES = [
    { color: '#fbbf24', bg: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.3)', emoji: '🥇' },
    { color: '#94a3b8', bg: 'rgba(148,163,184,0.15)', border: 'rgba(148,163,184,0.3)', emoji: '🥈' },
    { color: '#cd7f32', bg: 'rgba(205,127,50,0.15)', border: 'rgba(205,127,50,0.3)', emoji: '🥉' },
  ];

  return (
    <div className="page-container" style={{ paddingTop: 68 }}>
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '40px 0 30px', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-bg" style={{ opacity: 0.5 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label"><Users size={10} /> Community</div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '8px' }}>
            Thoni Community
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Join thousands of developers and Discord enthusiasts</p>

          <div style={{ display: 'flex', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
            <a href="https://discord.gg/thonitech" target="_blank" rel="noopener noreferrer" className="btn-discord" style={{ fontSize: '0.9rem', padding: '10px 24px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
              </svg>
              Join Discord Server
            </a>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Trophy size={20} color="var(--accent-bright)" /> Leaderboard
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {(loading ? MOCK_LEADERBOARD : leaderboard).map((u, i) => {
                const rank = RANK_STYLES[i];
                return (
                  <div key={u._id} className="card glass-hover" style={{
                    padding: '14px 18px',
                    display: 'flex', alignItems: 'center', gap: '14px',
                    border: i < 3 ? `1px solid ${rank?.border}` : '1px solid var(--border)',
                  }}>
                    <div style={{
                      width: 32, height: 32,
                      borderRadius: '8px',
                      background: i < 3 ? rank.bg : 'var(--bg-elevated)',
                      border: `1px solid ${i < 3 ? rank.border : 'var(--border)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      color: i < 3 ? rank.color : 'var(--text-muted)',
                    }}>
                      {i < 3 ? rank.emoji : i + 1}
                    </div>
                    <div style={{
                      width: 36, height: 36,
                      borderRadius: '50%',
                      background: 'var(--bg-elevated)',
                      border: '2px solid var(--border)',
                      overflow: 'hidden', flexShrink: 0,
                    }}>
                      <img
                        src={u.avatarURL || `https://cdn.discordapp.com/embed/avatars/${parseInt(u.discriminator || 0) % 5}.png`}
                        alt={u.username}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        onError={e => e.target.src = `https://cdn.discordapp.com/embed/avatars/0.png`}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{u.username}</span>
                        {u.badges?.map((b, bi) => <span key={bi} style={{ fontSize: '0.7rem' }}>{b}</span>)}
                        <span className={`badge ${u.role === 'admin' ? 'badge-pink' : u.role === 'moderator' ? 'badge-purple' : 'badge-cyan'}`} style={{ fontSize: '0.6rem' }}>
                          {u.role}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent-bright)', fontSize: '0.95rem', flexShrink: 0 }}>
                      ${(u.balance || 0).toFixed(0)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Zap size={20} color="var(--cyan)" /> Announcements
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {ANNOUNCEMENTS.map((ann) => (
                <div key={ann.id} className="card glass-hover" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
                      <span style={{ fontSize: '1.2rem' }}>{ann.emoji}</span>
                      <h3 style={{ fontWeight: 700, fontSize: '0.92rem', lineHeight: 1.3 }}>{ann.title}</h3>
                    </div>
                    <span className={`badge ${TAG_COLORS[ann.tag]}`} style={{ flexShrink: 0, marginLeft: '8px' }}>{ann.tag}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '10px' }}>{ann.content}</p>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    {new Date(ann.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="divider" />

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '16px' }}>💬</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: '12px' }}>
            Join the Conversation
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: 460, margin: '0 auto 28px', lineHeight: 1.7 }}>
            Connect with developers, get support, share your projects, and stay updated on the latest releases.
          </p>
          <a href="https://discord.gg/thonitech" target="_blank" rel="noopener noreferrer" className="btn-discord" style={{ fontSize: '1rem', padding: '13px 36px', display: 'inline-flex' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.082.114 18.105.133 18.12a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
            </svg>
            Join Our Discord
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div[style*="grid-template-columns: '1fr 1fr'"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
