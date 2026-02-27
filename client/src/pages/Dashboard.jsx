import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ShoppingBag, Star, Award, Settings, Edit3, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ordersAPI, usersAPI } from '../utils/api';
import toast from 'react-hot-toast';

const STATUS_COLORS = {
  completed: 'badge-green',
  pending: 'badge-gold',
  processing: 'badge-purple',
  cancelled: 'badge-pink',
  refunded: 'badge-cyan',
};

export default function Dashboard() {
  const { user, loading, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [tab, setTab] = useState('overview');
  const [editBio, setEditBio] = useState(false);
  const [bioValue, setBioValue] = useState('');

  useEffect(() => {
    if (!loading && !user) navigate('/');
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      setBioValue(user.bio || '');
      ordersAPI.myOrders().then(({ data }) => setOrders(data.orders || [])).catch(() => {}).finally(() => setOrdersLoading(false));
    }
  }, [user]);

  const saveBio = async () => {
    try {
      await usersAPI.updateProfile({ bio: bioValue });
      await refreshUser();
      setEditBio(false);
      toast.success('Profile updated!');
    } catch {
      toast.error('Failed to update profile');
    }
  };

  if (loading || !user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 40, height: 40, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  const avatarUrl = user.avatarURL || `https://cdn.discordapp.com/embed/avatars/0.png`;
  const totalSpent = orders.filter(o => o.status === 'completed').reduce((s, o) => s + o.totalAmount, 0);

  const TABS = [
    { id: 'overview', label: 'Overview', icon: <User size={15} /> },
    { id: 'orders', label: `Orders (${orders.length})`, icon: <ShoppingBag size={15} /> },
    { id: 'profile', label: 'Profile', icon: <Settings size={15} /> },
  ];

  return (
    <div className="page-container" style={{ paddingTop: 68 }}>
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '32px 0', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-bg" style={{ opacity: 0.4 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <img src={avatarUrl} alt={user.username} style={{ width: 72, height: 72, borderRadius: '50%', border: '3px solid var(--accent)', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', bottom: 2, right: 2,
                width: 16, height: 16,
                borderRadius: '50%',
                background: 'var(--green)',
                border: '2px solid var(--bg-secondary)',
              }} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>{user.username}</h1>
                <span className={`badge ${user.role === 'admin' ? 'badge-pink' : user.role === 'moderator' ? 'badge-purple' : 'badge-cyan'}`}>
                  {user.role}
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
                #{user.discordId}
              </p>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: '16px' }}>
              <div className="glass" style={{ padding: '16px 24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--accent-bright)' }}>${user.balance?.toFixed(2) || '0.00'}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>Balance</div>
              </div>
              <div className="glass" style={{ padding: '16px 24px', borderRadius: '12px', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', color: 'var(--cyan)' }}>${totalSpent.toFixed(2)}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>Total Spent</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        <div style={{ display: 'flex', gap: '4px', marginBottom: '32px', background: 'var(--bg-secondary)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border)', width: 'fit-content' }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 20px',
              borderRadius: '8px',
              background: tab === t.id ? 'var(--accent)' : 'transparent',
              color: tab === t.id ? 'white' : 'var(--text-secondary)',
              fontSize: '0.85rem',
              fontWeight: tab === t.id ? 600 : 400,
              transition: 'var(--transition)',
              cursor: 'pointer',
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
            {[
              { icon: <ShoppingBag size={20} />, label: 'Total Orders', value: orders.length, color: 'var(--accent)' },
              { icon: <Check size={20} />, label: 'Completed', value: orders.filter(o => o.status === 'completed').length, color: 'var(--green)' },
              { icon: <Star size={20} />, label: 'Products Owned', value: orders.filter(o => o.status === 'completed').reduce((s, o) => s + o.items.length, 0), color: 'var(--cyan)' },
              { icon: <Award size={20} />, label: 'Badges', value: user.badges?.length || 0, color: 'var(--pink)' },
            ].map((stat) => (
              <div key={stat.label} className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>{stat.label}</p>
                    <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: stat.color }}>{stat.value}</p>
                  </div>
                  <div style={{ width: 44, height: 44, borderRadius: '10px', background: `${stat.color}20`, border: `1px solid ${stat.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                    {stat.icon}
                  </div>
                </div>
              </div>
            ))}

            {user.bio && (
              <div className="card" style={{ padding: '24px', gridColumn: 'span 2' }}>
                <h3 style={{ fontWeight: 600, marginBottom: '8px', fontSize: '0.9rem' }}>About Me</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>{user.bio}</p>
              </div>
            )}
          </div>
        )}

        {tab === 'orders' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {ordersLoading ? (
              <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
                <div style={{ width: 32, height: 32, border: '3px solid var(--border)', borderTop: '3px solid var(--accent)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
                <p>No orders yet. Start shopping!</p>
              </div>
            ) : orders.map((order) => (
              <div key={order._id} className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                      #{order._id.slice(-8).toUpperCase()}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={`badge ${STATUS_COLORS[order.status]}`}>{order.status}</span>
                    <span style={{ fontWeight: 700, color: 'var(--accent-bright)', fontFamily: 'var(--font-display)' }}>${order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {order.items.map((item, i) => (
                    <div key={i} className="tag">{item.name}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <div style={{ maxWidth: 600 }}>
            <div className="card" style={{ padding: '28px', marginBottom: '20px' }}>
              <h3 style={{ fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={16} /> Discord Profile
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { label: 'Username', value: user.username },
                  { label: 'Discord ID', value: user.discordId, mono: true },
                  { label: 'Email', value: user.email || 'Not provided' },
                  { label: 'Role', value: user.role },
                  { label: 'Member Since', value: new Date(user.joinedAt || user.createdAt).toLocaleDateString() },
                ].map(field => (
                  <div key={field.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{field.label}</span>
                    <span style={{ fontSize: '0.85rem', fontFamily: field.mono ? 'var(--font-mono)' : 'inherit', color: 'var(--text-secondary)' }}>{field.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Edit3 size={16} /> Bio
                </h3>
                {!editBio ? (
                  <button onClick={() => setEditBio(true)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                    Edit
                  </button>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={saveBio} className="btn-primary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                      <Check size={13} /> Save
                    </button>
                    <button onClick={() => setEditBio(false)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                      <X size={13} />
                    </button>
                  </div>
                )}
              </div>
              {editBio ? (
                <textarea
                  className="input-field"
                  value={bioValue}
                  onChange={e => setBioValue(e.target.value)}
                  rows={4}
                  maxLength={500}
                  placeholder="Tell the community about yourself..."
                  style={{ resize: 'vertical' }}
                />
              ) : (
                <p style={{ color: user.bio ? 'var(--text-secondary)' : 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  {user.bio || 'No bio yet. Click Edit to add one.'}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
