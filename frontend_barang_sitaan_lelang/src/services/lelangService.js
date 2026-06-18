import api from '@/services/api.js';

const getLelang = async () => {
  const response = await api.get('/lelang');
  return response.data;
};

const getLelangById = async (id) => {
  const response = await api.get(`/lelang/${id}`);
  return response.data;
};

export default {
  getLelang,
  getLelangById,
};
