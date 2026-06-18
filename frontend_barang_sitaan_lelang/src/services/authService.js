import api from '@/services/api.js';

const login = async (payload) => {
  const response = await api.post('/auth/login', payload);
  return response.data;
};

const register = async (formData) => {
  const response = await api.post('/auth/register', formData);
  return response.data;
};

const logout = async () => {
  const response = await api.post('/auth/logout');
  return response.data;
};

const profile = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

const forgotPassword = async (payload) => {
  const response = await api.post('/auth/forgot-password', payload);
  return response.data;
};

const resetPassword = async (payload) => {
  const response = await api.post('/auth/reset-password', payload);
  return response.data;
};

export default {
  login,
  register,
  logout,
  profile,
  forgotPassword,
  resetPassword,
};
