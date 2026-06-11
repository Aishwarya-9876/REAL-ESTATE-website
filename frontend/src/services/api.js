import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
  : '/api';

const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error ||
      error.message ||
      'Failed to connect to the server. Please ensure the backend is running.';
    return Promise.reject(new Error(message));
  }
);

export const getProperties = (params = {}) => api.get('/properties', { params });
export const getPropertyById = (id) => api.get(`/properties/${id}`);
export const getFeaturedProperties = () => api.get('/featured-properties');
export const getAgents = () => api.get('/agents');
export const getAgentById = (id) => api.get(`/agents/${id}`);

export default api;
