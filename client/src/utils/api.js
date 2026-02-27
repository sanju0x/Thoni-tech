import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message = err.response?.data?.error || err.message;
    return Promise.reject(new Error(message));
  }
);

export const authAPI = {
  me: () => api.get('/auth/me'),
  logout: () => api.get('/auth/logout'),
};

export const productsAPI = {
  getAll: (params) => api.get('/api/products', { params }),
  getFeatured: () => api.get('/api/products/featured'),
  getOne: (slug) => api.get(`/api/products/${slug}`),
  create: (data) => api.post('/api/products', data),
  update: (id, data) => api.put(`/api/products/${id}`, data),
  delete: (id) => api.delete(`/api/products/${id}`),
  review: (id, data) => api.post(`/api/products/${id}/review`, data),
};

export const usersAPI = {
  profile: () => api.get('/api/users/profile'),
  updateProfile: (data) => api.put('/api/users/profile', data),
  leaderboard: () => api.get('/api/users/leaderboard'),
  getAll: (params) => api.get('/api/users', { params }),
  setRole: (id, role) => api.put(`/api/users/${id}/role`, { role }),
};

export const ordersAPI = {
  create: (items) => api.post('/api/orders', { items }),
  myOrders: () => api.get('/api/orders/my'),
  getAll: () => api.get('/api/orders'),
  updateStatus: (id, status) => api.put(`/api/orders/${id}/status`, { status }),
};

export default api;
