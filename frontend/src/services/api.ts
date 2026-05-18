import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const classifyProduct = async (description: string) => {
  return apiClient.post('/api/classify', { description });
};

export const getHistory = async () => {
  return apiClient.get('/api/history');
};

export default apiClient;
