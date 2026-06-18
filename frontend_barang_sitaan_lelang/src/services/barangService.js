import api from '@/services/api.js';

const getBarang = async () => {
  const response = await api.get('/barang');
  return response.data;
};

const getBarangById = async (id) => {
  const response = await api.get(`/barang/${id}`);
  return response.data;
};

export default {
  getBarang,
  getBarangById,
};
