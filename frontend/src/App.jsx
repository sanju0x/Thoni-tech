import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Dashboard from './pages/Dashboard';
import AuthCallback from './pages/AuthCallback';
import Community from './pages/Community';
import useAuthStore from './context/authStore';

function AppContent() {
  const { token, fetchUser } = useAuthStore();

  useEffect(() => {
    if (token) fetchUser();
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/community" element={<Community />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </AnimatePresence>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e1e2e',
            color: '#f1f0ff',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '12px',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '0.9rem',
          },
          success: {
            iconTheme: { primary: '#4ade80', secondary: '#1e1e2e' }
          },
          error: {
            iconTheme: { primary: '#f87171', secondary: '#1e1e2e' }
          }
        }}
      />
    </BrowserRouter>
  );
}

export default function App() {
  return <AppContent />;
}
