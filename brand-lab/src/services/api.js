// src/services/api.js

import axios from 'axios';

const API_URL = 'http://localhost:8000/api';
export const MEDIA_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login/', credentials),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats/'),
};

export const inquiryAPI = {
  getAll: () => api.get('/inquiries/'),
  create: (data) => api.post('/inquiries/', data),
  update: (id, data) => api.patch(`/inquiries/${id}/`, data),
  delete: (id) => api.delete(`/inquiries/${id}/`),
};

export const projectAPI = {
  getAll: () => api.get('/projects/'),
  create: (formData) => api.post('/projects/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => api.patch(`/projects/${id}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => api.delete(`/projects/${id}/`),
};

export const testimonialAPI = {
  getAll: () => api.get('/testimonials/'),
  create: (formData) => api.post('/testimonials/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => api.patch(`/testimonials/${id}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => api.delete(`/testimonials/${id}/`),
};

export const serviceAPI = {
  getAll: () => api.get('/services/'),
  create: (formData) => api.post('/services/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id, formData) => api.patch(`/services/${id}/`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/services/${id}/`),
};
// ✅ Public API - no auth needed
export const publicAPI = {
  getServices: () => axios.get(`${API_URL}/services/`),
  getProjects: () => axios.get(`${API_URL}/projects/`),
  getTestimonials: () => axios.get(`${API_URL}/testimonials/`),
};
export default api;