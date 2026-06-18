import api from '@/services/api.js';

const getNotifications = async () => {
  const response = await api.get('/notifikasi');
  return response.data;
};

export default {
  getNotifications,
};
