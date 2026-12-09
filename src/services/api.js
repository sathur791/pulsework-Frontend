import axios from 'axios';

const rawUrl = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_SERVER_URL ||
  (import.meta.env.PROD ? 'https://pulsework-backend-2.onrender.com' : 'http://localhost:5000')
).replace(/\/+$/, '');
const baseURL = rawUrl.endsWith('/api/v1') ? rawUrl : `${rawUrl}/api/v1`;

const api = axios.create({ baseURL, timeout: 60000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('pw_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('pw_token');
      localStorage.removeItem('pw_user');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/signup') {
        window.location.assign('/login');
      }
    }
    return Promise.reject(err);
  },
);

export const messageOf = (err) => err.response?.data?.message || err.message || 'Something went wrong';
export default api;
