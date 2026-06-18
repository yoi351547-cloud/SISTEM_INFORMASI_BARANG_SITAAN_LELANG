import api from '@/services/api.js';

const getProfile = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

const updateProfile = async (payload) => {
  const response = await api.put('/auth/profile', payload);
  return response.data;
};

export default {
  getProfile,
  updateProfile,
};
