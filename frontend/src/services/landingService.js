import apiClient from './apiClient';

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
  const { data } = await apiClient.post('/poc-requests', payload);
  return data;
}

export async function submitContactMessage(payload) {
  const { data } = await apiClient.post('/contact-messages', payload);
  return data;
}
