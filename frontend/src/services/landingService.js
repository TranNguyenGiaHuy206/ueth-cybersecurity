import apiClient from './apiClient';
import { getCustomerToken } from './authService';

export async function getLandingData() {
  const { data } = await apiClient.get('/landing');
  return data;
}

export async function getResources(category) {
  const { data } = await apiClient.get('/resources', {
    params: category ? { category } : {},
  });
  return data;
}

export async function searchAll(q) {
  const { data } = await apiClient.get('/search', {
    params: { q },
  });
  return data;
}

export async function submitPocRequest(payload) {
  const token = getCustomerToken();
  const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  const { data } = await apiClient.post('/poc-requests', payload, config);
  return data;
}
