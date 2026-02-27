import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import useAuthStore from '../context/authStore';

export default function AuthCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { setToken, fetchUser } = useAuthStore();

  useEffect(() => {
    const token = params.get('token');
    const error = params.get('error');

    if (error) {
      toast.error('Discord authentication failed. Please try again.');
      navigate('/');
      return;
    }

    if (token) {
      setToken(token);
      fetchUser().then(() => {
        toast.success('Welcome to Thoni Tech! 🎉');
        navigate('/dashboard');
      }).catch(() => {
        toast.error('Authentication error. Please try again.');
        navigate('/');
      });
    } else {
      navigate('/');
    }
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 24
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{
          width: 48,
          height: 48,
          border: '3px solid var(--border)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%'
        }}
      />
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--text)', marginBottom: 8 }}>
          Authenticating...
        </h2>
        <p style={{ color: 'var(--text-muted)' }}>Connecting your Discord account</p>
      </div>
    </div>
  );
}
