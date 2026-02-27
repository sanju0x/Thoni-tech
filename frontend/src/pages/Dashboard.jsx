import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../context/authStore';
import api from '../utils/api';
import './Dashboard.css';

const StatBox = ({ icon, label, value, color }) => (
  <motion.div
    className="dash-stat"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -4 }}
  >
    <div className="dash-stat-icon" style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
      {icon}
    </div>
    <div>
      <div className="dash-stat-value">{value}</div>
      <div className="dash-stat-label">{label}</div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const { user, fetchUser } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      api.get('/users/orders')
        .then(r => setOrders(r.data))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (!user) return <Navigate to="/" replace />;

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } }
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const roleColors = { admin: 'var(--accent)', premium: 'var(--cyan)', member: 'var(--green)' };
  const roleColor = roleColors[user.role] || 'var(--green)';

  return (
    <div className="dashboard-page">
      <div className="noise-bg" />
      <div className="dash-bg-orb" />

      <div className="container">
        <motion.div
          className="dashboard"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="dash-header" variants={fadeUp}>
            <div className="dash-profile">
              <div className="dash-avatar-wrap">
                <img src={user.avatar} alt={user.username} className="dash-avatar" />
                <div className="dash-avatar-ring" style={{ borderColor: roleColor }} />
              </div>
              <div className="dash-profile-info">
                <h1 className="dash-username">{user.username}</h1>
                <div className="dash-badges">
                  <span className="badge" style={{
                    background: `${roleColor}20`,
                    color: roleColor,
                    border: `1px solid ${roleColor}40`,
                    textTransform: 'capitalize'
                  }}>
                    {user.role}
                  </span>
                  {user.email && <span className="dash-email">{user.email}</span>}
                </div>
              </div>
            </div>
            <div className="dash-balance-card">
              <div className="balance-label">Account Balance</div>
              <div className="balance-value">${(user.balance || 0).toFixed(2)}</div>
              <div className="balance-sub">Available credits</div>
            </div>
          </motion.div>

          <motion.div className="dash-stats-row" variants={fadeUp}>
            <StatBox icon="📦" label="Total Purchases" value={orders.length} color="var(--accent)" />
            <StatBox icon="⭐" label="Account Type" value={user.role.charAt(0).toUpperCase() + user.role.slice(1)} color="var(--cyan)" />
            <StatBox icon="💬" label="Discord ID" value={`#${user.discordId?.slice(-4)}`} color="var(--orange)" />
            <StatBox icon="📅" label="Member Since" value={new Date().getFullYear()} color="var(--green)" />
          </motion.div>

          <motion.div className="dash-section" variants={fadeUp}>
            <h2 className="dash-section-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Purchase History
            </h2>

            {loading ? (
              <div className="dash-loading">
                <div className="loading-spinner" />
                <span>Loading orders...</span>
              </div>
            ) : orders.length === 0 ? (
              <div className="dash-empty">
                <span>🛒</span>
                <h3>No purchases yet</h3>
                <p>Head to the shop to find premium tools</p>
                <a href="/shop" className="glow-btn" style={{ display: 'inline-flex', marginTop: 16 }}>
                  <span>Browse Shop</span>
                </a>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map((order, i) => (
                  <motion.div
                    key={order._id}
                    className="order-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <div className="order-icon">
                      {order.product?.icon || '📦'}
                    </div>
                    <div className="order-info">
                      <div className="order-name">{order.product?.name || 'Unknown Product'}</div>
                      <div className="order-date">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                    </div>
                    <div className="order-right">
                      <div className="order-amount">${order.amount?.toFixed(2)}</div>
                      <span className={`badge badge-${order.status === 'completed' ? 'green' : 'orange'}`}>
                        {order.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {user.role === 'admin' && (
            <motion.div className="dash-admin-banner" variants={fadeUp}>
              <div className="admin-banner-content">
                <span>🛡️</span>
                <div>
                  <h3>Admin Panel</h3>
                  <p>You have admin access. Manage products, users, and orders.</p>
                </div>
              </div>
              <a href="/admin" className="ghost-btn">Open Admin Panel →</a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
