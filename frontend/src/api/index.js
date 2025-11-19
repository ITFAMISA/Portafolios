import axios from './axios';

// Auth API
export const authAPI = {
  login: (credentials) => axios.post('/auth/login', credentials),
  register: (userData) => axios.post('/auth/register', userData),
  getMe: () => axios.get('/auth/me'),
  updatePassword: (passwords) => axios.put('/auth/password', passwords),
};

// Projects API
export const projectsAPI = {
  getAll: (params) => axios.get('/projects', { params }),
  getById: (id) => axios.get(`/projects/${id}`),
  create: (data) => axios.post('/projects', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, data) => axios.put(`/projects/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => axios.delete(`/projects/${id}`),
  addImage: (id, data) => axios.post(`/projects/${id}/images`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getCategories: () => axios.get('/projects/categories'),
};

// Technologies API
export const technologiesAPI = {
  getAll: (params) => axios.get('/technologies', { params }),
  getById: (id) => axios.get(`/technologies/${id}`),
  create: (data) => axios.post('/technologies', data),
  update: (id, data) => axios.put(`/technologies/${id}`, data),
  delete: (id) => axios.delete(`/technologies/${id}`),
};

// Experiences API
export const experiencesAPI = {
  getAll: () => axios.get('/experiences'),
  getById: (id) => axios.get(`/experiences/${id}`),
  create: (data) => axios.post('/experiences', data),
  update: (id, data) => axios.put(`/experiences/${id}`, data),
  delete: (id) => axios.delete(`/experiences/${id}`),
};

// Education API
export const educationAPI = {
  getAll: () => axios.get('/education'),
  getById: (id) => axios.get(`/education/${id}`),
  create: (data) => axios.post('/education', data),
  update: (id, data) => axios.put(`/education/${id}`, data),
  delete: (id) => axios.delete(`/education/${id}`),
};

// Contact API
export const contactAPI = {
  sendMessage: (data) => axios.post('/contact', data),
  getMessages: (params) => axios.get('/contact/messages', { params }),
  getMessage: (id) => axios.get(`/contact/messages/${id}`),
  markAsRead: (id) => axios.put(`/contact/messages/${id}/read`),
  deleteMessage: (id) => axios.delete(`/contact/messages/${id}`),
  getUnreadCount: () => axios.get('/contact/unread-count'),
};

// Personal Info API
export const personalInfoAPI = {
  get: () => axios.get('/personal-info'),
  update: (data) => axios.put('/personal-info', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

// Social Links API
export const socialLinksAPI = {
  getAll: () => axios.get('/social-links'),
  getById: (id) => axios.get(`/social-links/${id}`),
  create: (data) => axios.post('/social-links', data),
  update: (id, data) => axios.put(`/social-links/${id}`, data),
  delete: (id) => axios.delete(`/social-links/${id}`),
};

// Themes API
export const themesAPI = {
  getAll: () => axios.get('/themes'),
  getActive: () => axios.get('/themes/active'),
  getPreviews: () => axios.get('/themes/previews'),
  getByCategory: (category) => axios.get(`/themes/category/${category}`),
  getById: (id) => axios.get(`/themes/${id}`),
  create: (data) => axios.post('/themes', data),
  update: (id, data) => axios.put(`/themes/${id}`, data),
  activate: (id) => axios.put(`/themes/${id}/activate`),
  delete: (id) => axios.delete(`/themes/${id}`),
  reorder: (order) => axios.post('/themes/reorder', { order }),
};

export default {
  auth: authAPI,
  projects: projectsAPI,
  technologies: technologiesAPI,
  experiences: experiencesAPI,
  education: educationAPI,
  contact: contactAPI,
  personalInfo: personalInfoAPI,
  socialLinks: socialLinksAPI,
  themes: themesAPI,
};
