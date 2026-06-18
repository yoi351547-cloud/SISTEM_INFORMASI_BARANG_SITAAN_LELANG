import api from '@/services/api.js';

const summary = async () => {
  const response = await api.get('/dashboard/summary');
  return response.data;
};

const activity = async () => {
  const response = await api.get('/dashboard/activity');
  return response.data;
};

export default {
  summary,
  activity,
};
