import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { items, removeItem, total, count, isOpen, setIsOpen } = useCart();
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) { login(); return; }
    setIsOpen(false);
    navigate('/checkout');
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        onClick={() => setIsOpen(false)}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(4px)',
          zIndex: 1001,
          animation: 'fadeIn 0.2s ease',
        }}
      />
      <div style={{
        position: 'fixed',
        top: 0, right: 0, bottom: 0,
        width: 380,
        background: 'var(--bg-secondary)',
        borderLeft: '1px solid var(--border)',
        zIndex: 1002,
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideInRight 0.3s ease',
      }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} color="var(--accent-bright)" />
            <span style={{ fontWeight: 700, fontSize: '1rem' }}>Cart</span>
            <span className="badge badge-purple">{count} items</span>
          </div>
          <button onClick={() => setIsOpen(false)} style={{ color: 'var(--text-secondary)', padding: '4px', borderRadius: '6px' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
              <p style={{ fontSize: '0.95rem' }}>Your cart is empty</p>
              <button onClick={() => { setIsOpen(false); }} style={{ marginTop: '16px', color: 'var(--accent-bright)', fontSize: '0.85rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                Browse Shop →
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {items.map((item) => (
                <div key={item._id} className="card" style={{ padding: '14px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{
                    width: 48, height: 48,
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, var(--accent), var(--cyan))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem', flexShrink: 0,
                  }}>
                    {item.category === 'discord-bot' ? '🤖' : item.category === 'website' ? '🌐' : '📦'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.category}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontWeight: 700, color: 'var(--accent-bright)', fontSize: '0.95rem' }}>${item.price}</div>
                    <button onClick={() => removeItem(item._id)} style={{ color: '#ef4444', marginTop: '4px', opacity: 0.7 }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Total</span>
              <span style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--accent-bright)' }}>${total.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              {user ? 'Checkout' : 'Login to Checkout'}
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
