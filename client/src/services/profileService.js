import api from './api';

export const getProfile = async () => {
  const res = await api.get('/profile');
  return res.data;
};

export const saveProfile = async (profileData) => {
  const res = await api.post('/profile', profileData);
  return res.data;
};