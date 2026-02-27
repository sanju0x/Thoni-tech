import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../utils/api';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,

      setToken: (token) => {
        localStorage.setItem('tt_token', token);
        set({ token });
      },

      fetchUser: async () => {
        set({ isLoading: true });
        try {
          const { data } = await api.get('/auth/me');
          set({ user: data, isLoading: false });
        } catch {
          set({ user: null, token: null, isLoading: false });
          localStorage.removeItem('tt_token');
        }
      },

      logout: async () => {
        try {
          await api.post('/auth/logout');
        } catch {}
        localStorage.removeItem('tt_token');
        set({ user: null, token: null });
      },

      loginWithDiscord: () => {
        window.location.href = '/api/auth/discord';
      }
    }),
    { name: 'thoni-auth', partialize: (state) => ({ token: state.token }) }
  )
);

export default useAuthStore;
