import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Unable to connect to the server';
    if (error.response?.status === 401) window.dispatchEvent(new Event('clouddesk:unauthorized'));
    return Promise.reject({ message, fields: error.response?.data?.fields || {}, status: error.response?.status });
  }
);

export default api;
