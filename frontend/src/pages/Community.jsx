import { motion } from 'framer-motion';
import './Community.css';

const CHANNELS = [
  { name: 'general', icon: '#', desc: 'General discussion', members: 1243, color: 'var(--accent)' },
  { name: 'showcase', icon: '🚀', desc: 'Show your projects', members: 891, color: 'var(--cyan)' },
  { name: 'help', icon: '🆘', desc: 'Get technical help', members: 2341, color: 'var(--green)' },
  { name: 'bots', icon: '🤖', desc: 'Bot development talk', members: 743, color: 'var(--orange)' },
  { name: 'resources', icon: '📚', desc: 'Useful links & tutorials', members: 564, color: 'var(--accent-2)' },
  { name: 'off-topic', icon: '💬', desc: 'Random chat', members: 1892, color: 'var(--red)' },
];

const RECENT_POSTS = [
  { user: 'xenodev', avatar: '🧑‍💻', time: '2m ago', content: 'Just released v2 of my moderation bot. Check out the new slash commands! 🚀', likes: 24, replies: 8 },
  { user: 'kira.scripts', avatar: '👩‍💻', time: '15m ago', content: 'Anyone know the best way to handle rate limiting in Discord.js? Running into issues with 10k+ servers.', likes: 11, replies: 23 },
  { user: 'torb_builds', avatar: '🧑‍🚀', time: '1h ago', content: 'Finished the dashboard template I\'ve been working on. Landing in the shop next week 🎨', likes: 67, replies: 14 },
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16,1,0.3,1] } } };

export default function Community() {
  return (
    <div className="community-page">
      <div className="noise-bg" />

      <div className="comm-hero">
        <div className="comm-hero-orb" />
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="badge badge-green">
              <span style={{ width: 6, height: 6, background: 'var(--green)', borderRadius: '50%', boxShadow: '0 0 6px var(--green)', display:'inline-block' }} />
              Live Community
            </span>
            <h1 className="comm-title">Where Builders<br /><span className="gradient-text">Connect</span></h1>
            <p className="comm-sub">Join 12,000+ developers in real-time discussions, project showcases, and collaborative coding.</p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <a href="https://discord.gg/thonitech" target="_blank" rel="noopener" className="glow-btn">
                <span>
                  <svg width="18" height="14" viewBox="0 0 71 55" fill="white">
                    <path d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978Z"/>
                  </svg>
                  Join Discord Server
                </span>
              </a>
              <button className="ghost-btn">Browse Forum</button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container comm-body">
        <div className="comm-grid">
          <motion.div
            className="comm-sidebar"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 className="comm-section-heading" variants={fadeUp}>📡 Channels</motion.h2>
            {CHANNELS.map(ch => (
              <motion.div key={ch.name} className="channel-item" variants={fadeUp} whileHover={{ x: 4 }}>
                <div className="channel-icon" style={{ background: `${ch.color}20`, border: `1px solid ${ch.color}30` }}>
                  {ch.icon}
                </div>
                <div className="channel-info">
                  <div className="channel-name">#{ch.name}</div>
                  <div className="channel-desc">{ch.desc}</div>
                </div>
                <div className="channel-members">
                  <div className="members-dot" style={{ background: ch.color }} />
                  {ch.members.toLocaleString()}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="comm-feed">
            <h2 className="comm-section-heading">💬 Recent Activity</h2>
            <motion.div
              className="posts-list"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {RECENT_POSTS.map((post, i) => (
                <motion.div key={i} className="post-card" variants={fadeUp} whileHover={{ y: -2 }}>
                  <div className="post-avatar">{post.avatar}</div>
                  <div className="post-content">
                    <div className="post-meta">
                      <span className="post-user">{post.user}</span>
                      <span className="post-time">{post.time}</span>
                    </div>
                    <p className="post-text">{post.content}</p>
                    <div className="post-actions">
                      <button className="post-action">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                        {post.likes}
                      </button>
                      <button className="post-action">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                        {post.replies} replies
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
