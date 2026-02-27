import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import useAuthStore from '../context/authStore';
import './Home.css';

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 8,
  duration: Math.random() * 10 + 8,
}));

const STATS = [
  { value: '12K+', label: 'Community Members', icon: '👥' },
  { value: '50+', label: 'Premium Products', icon: '📦' },
  { value: '99.9%', label: 'Uptime Guarantee', icon: '⚡' },
  { value: '24/7', label: 'Support Available', icon: '🛡️' },
];

const FEATURES = [
  {
    icon: '🤖',
    title: 'Discord Bots',
    desc: 'Powerful, customizable bots for moderation, music, economy, and more. Production-ready with extensive documentation.',
    badge: 'Popular',
    color: 'var(--accent)'
  },
  {
    icon: '⚙️',
    title: 'Premium Scripts',
    desc: 'Battle-tested automation scripts and tools that save hours of manual work. Compatible with all major platforms.',
    badge: 'New',
    color: 'var(--cyan)'
  },
  {
    icon: '🎨',
    title: 'Web Templates',
    desc: 'Stunning, responsive web templates built with modern frameworks. One-click deploy to Vercel or Netlify.',
    badge: 'Hot',
    color: 'var(--orange)'
  },
  {
    icon: '🌐',
    title: 'Community Hub',
    desc: 'Connect with 12k+ developers, share projects, get code reviews, and collaborate on open-source initiatives.',
    badge: 'Free',
    color: 'var(--green)'
  },
];

const TESTIMONIALS = [
  { name: 'Alex Chen', role: 'Server Owner', text: 'The moderation bot saved our server. Handles 20k+ members flawlessly. Best investment we made.', avatar: '🧑‍💻', rating: 5 },
  { name: 'Sarah K.', role: 'Developer', text: 'Thoni Tech templates are insanely good. Clean code, great docs, and the community support is unmatched.', avatar: '👩‍🎨', rating: 5 },
  { name: 'Marcus R.', role: 'Community Lead', text: 'Joined 2 years ago. Went from beginner to shipping my own bots thanks to this community.', avatar: '🧑‍🚀', rating: 5 },
];

const CountUp = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const observed = useRef(false);
  const numTarget = parseFloat(target.replace(/[^0-9.]/g, ''));
  const prefix = target.match(/[^0-9.]/) ? '' : '';

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !observed.current) {
        observed.current = true;
        let start = 0;
        const step = numTarget / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= numTarget) { setCount(numTarget); clearInterval(timer); }
          else setCount(Math.floor(start * 10) / 10);
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numTarget]);

  return <span ref={ref}>{count}{target.replace(/[0-9.]/g, '')}</span>;
};

export default function Home() {
  const { loginWithDiscord, user } = useAuthStore();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="home">
      <div className="noise-bg" />

      <section className="hero" ref={heroRef}>
        <div className="hero-particles">
          {PARTICLES.map(p => (
            <div
              key={p.id}
              className="particle"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
                animationDelay: `${p.delay}s`,
                animationDuration: `${p.duration}s`
              }}
            />
          ))}
        </div>

        <div className="hero-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>

        <motion.div
          className="hero-content container"
          style={{ y: heroY, opacity: heroOpacity }}
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp}>
            <span className="badge badge-accent hero-badge">
              <span className="badge-dot" />
              Now with 50+ Premium Products
            </span>
          </motion.div>

          <motion.h1 className="hero-title" variants={fadeUp}>
            The Developer
            <br />
            <span className="gradient-text">Community</span>
            <br />
            That Ships.
          </motion.h1>

          <motion.p className="hero-subtitle" variants={fadeUp}>
            Join 12,000+ developers building the next generation of Discord bots, web tools, and automation scripts. Premium resources, real community.
          </motion.p>

          <motion.div className="hero-cta" variants={fadeUp}>
            {user ? (
              <Link to="/shop" className="glow-btn">
                <span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                  </svg>
                  Browse Shop
                </span>
              </Link>
            ) : (
              <button className="glow-btn" onClick={loginWithDiscord}>
                <span>
                  <svg width="18" height="14" viewBox="0 0 71 55" fill="white">
                    <path d="M60.1045 4.8978C55.5792 2.8214 50.7265 1.2916 45.6527 0.41542C45.5603 0.39851 45.468 0.440769 45.4204 0.525289C44.7963 1.6353 44.105 3.0834 43.6209 4.2216C38.1637 3.4046 32.7345 3.4046 27.3892 4.2216C26.905 3.0581 26.1886 1.6353 25.5617 0.525289C25.5141 0.443589 25.4218 0.40133 25.3294 0.41542C20.2584 1.2888 15.4057 2.8186 10.8776 4.8978C10.8384 4.9147 10.8048 4.9429 10.7825 4.9795C1.57795 18.7309 -0.943561 32.1443 0.293408 45.3914C0.299005 45.4562 0.335386 45.5182 0.385761 45.5576C6.45866 50.0174 12.3413 52.7249 18.1147 54.5195C18.2071 54.5477 18.305 54.5139 18.3638 54.4378C19.7295 52.5728 20.9469 50.6063 21.9907 48.5383C22.0523 48.4172 21.9935 48.2735 21.8676 48.2256C19.9366 47.4931 18.0979 46.6 16.3292 45.5858C16.1893 45.5041 16.1781 45.304 16.3068 45.2082C16.679 44.9293 17.0513 44.6391 17.4067 44.3461C17.471 44.2926 17.5606 44.2813 17.6362 44.3151C29.2558 49.6202 41.8354 49.6202 53.3179 44.3151C53.3935 44.2785 53.4831 44.2898 53.5502 44.3433C53.9057 44.6363 54.2779 44.9293 54.6529 45.2082C54.7816 45.304 54.7732 45.5041 54.6333 45.5858C52.8646 46.6197 51.0259 47.4931 49.0921 48.2228C48.9662 48.2707 48.9102 48.4172 48.9718 48.5383C50.038 50.6034 51.2554 52.5699 52.5959 54.435C52.6519 54.5139 52.7526 54.5477 52.845 54.5195C58.6464 52.7249 64.529 50.0174 70.6019 45.5576C70.6551 45.5182 70.6887 45.459 70.6943 45.3942C72.1747 30.0791 68.2147 16.7757 60.1968 4.9823C60.1772 4.9429 60.1437 4.9147 60.1045 4.8978Z"/>
                  </svg>
                  Join with Discord
                </span>
              </button>
            )}
            <Link to="/shop" className="ghost-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>
              </svg>
              Browse Products
            </Link>
          </motion.div>

          <motion.div className="hero-trust" variants={fadeUp}>
            <div className="trust-avatars">
              {['🧑‍💻','👩‍🎨','🧑‍🚀','👨‍💼','👩‍💻'].map((a, i) => (
                <div key={i} className="trust-avatar" style={{ zIndex: 5 - i }}>{a}</div>
              ))}
            </div>
            <p><strong>12,000+</strong> developers already joined</p>
          </motion.div>
        </motion.div>

        <div className="hero-scroll-indicator">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 13l5 5 5-5M7 6l5 5 5-5"/>
            </svg>
          </motion.div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stat-card card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="stat-icon">{stat.icon}</span>
                <div className="stat-value"><CountUp target={stat.value} /></div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-cyan">What We Offer</span>
            <h2 className="section-title">Everything a Developer<br /><span className="gradient-text">Actually Needs</span></h2>
            <p className="section-desc">From Discord bots to web templates – premium tools built by developers, for developers.</p>
          </motion.div>

          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                className="feature-card card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8 }}
              >
                <div className="feature-glow" style={{ background: f.color }} />
                <div className="feature-icon-wrap" style={{ background: `${f.color}20`, border: `1px solid ${f.color}40` }}>
                  <span className="feature-icon">{f.icon}</span>
                </div>
                <div className="feature-badge badge" style={{ background: `${f.color}20`, color: f.color, border: `1px solid ${f.color}40` }}>
                  {f.badge}
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <Link to="/shop" className="feature-link">
                  Explore →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="badge badge-accent">Reviews</span>
            <h2 className="section-title">Loved by <span className="gradient-text">Developers</span></h2>
          </motion.div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                className="testimonial-card card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="stars">{'⭐'.repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.avatar}</div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="cta-orb-1" />
            <div className="cta-orb-2" />
            <span className="badge badge-green">Limited Time</span>
            <h2 className="cta-title">Start Building<br /><span className="gradient-text">Today for Free</span></h2>
            <p className="cta-desc">Join thousands of developers. No credit card required.</p>
            <div className="cta-actions">
              <button className="glow-btn" onClick={loginWithDiscord} style={{ fontSize: '1rem', padding: '14px 32px' }}>
                <span>Join the Community →</span>
              </button>
              <Link to="/shop" className="ghost-btn" style={{ fontSize: '1rem', padding: '14px 32px' }}>
                View Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="nav-brand">
                <div className="brand-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="brand-name">Thoni <span className="gradient-text">Tech</span></span>
              </div>
              <p className="footer-desc">The developer community that ships. Premium tools and resources for the modern developer.</p>
            </div>
            <div className="footer-links">
              <h4>Products</h4>
              <Link to="/shop?category=discord-bot">Discord Bots</Link>
              <Link to="/shop?category=template">Templates</Link>
              <Link to="/shop?category=script">Scripts</Link>
            </div>
            <div className="footer-links">
              <h4>Community</h4>
              <Link to="/community">Forum</Link>
              <Link to="/docs">Documentation</Link>
              <a href="#">Discord Server</a>
            </div>
            <div className="footer-links">
              <h4>Company</h4>
              <a href="#">About</a>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Thoni Tech. All rights reserved.</p>
            <p>Built with ❤️ for developers</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
