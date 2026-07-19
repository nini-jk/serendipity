import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const getProducts = async (params = {}) => {
  const response = await api.get('/products', { params });
  return response.data;
};

export const getProductBySlug = async (slug) => {
  const response = await api.get(`/products/${slug}`);
  return response.data;
};

// Categories API
export const getCategories = async () => {
  const response = await api.get('/categories');
  return response.data;
};

// Reviews API
export const getReviews = async () => {
  const response = await api.get('/reviews');
  return response.data;
};

// Gallery API
export const getGallery = async () => {
  const response = await api.get('/gallery');
  return response.data;
};

// Hero API
export const getHeroSlides = async () => {
  const response = await api.get('/hero');
  return response.data;
};

// Settings API
export const getSettings = async () => {
  const response = await api.get('/settings');
  return response.data;
};

// Contact API
export const submitContactForm = async (data) => {
  const response = await api.post('/contact', data);
  return response.data;
};

export default api;
