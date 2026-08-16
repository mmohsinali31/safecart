import api from './api';

export const uploadLabelImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('label', imageFile);

  const res = await api.post('/scan/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return res.data;
};