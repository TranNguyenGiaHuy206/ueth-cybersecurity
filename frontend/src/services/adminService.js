import apiClient from './apiClient';

const TOKEN_KEY = 'uteh_admin_token';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

function authConfig() {
  const token = getStoredToken();
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}

export async function adminLogin(email, password) {
  const { data } = await apiClient.post('/admin/login', { email, password });
  setStoredToken(data.token);
  localStorage.setItem('uteh_customer_token', data.token);
  return data;
}

export async function adminMe() {
  const { data } = await apiClient.get('/admin/me', authConfig());
  return data;
}

export async function adminLogout() {
  try {
    await apiClient.post('/admin/logout', {}, authConfig());
  } finally {
    setStoredToken(null);
  }
}

export async function getAdminStats() {
  const { data } = await apiClient.get('/admin/stats', authConfig());
  return data;
}

export async function getAdminPocRequests(params = {}) {
  const { data } = await apiClient.get('/admin/poc-requests', {
    ...authConfig(),
    params,
  });
  return data;
}

export async function updatePocStatus(id, status) {
  const { data } = await apiClient.patch(
    `/admin/poc-requests/${id}`,
    { status },
    authConfig()
  );
  return data;
}

export async function deletePocRequest(id) {
  const { data } = await apiClient.delete(`/admin/poc-requests/${id}`, authConfig());
  return data;
}

export async function getAdminResources() {
  const { data } = await apiClient.get('/admin/resources', authConfig());
  return data;
}

export async function createAdminResource(payload) {
  const { data } = await apiClient.post('/admin/resources', payload, authConfig());
  return data;
}

export async function updateAdminResource(id, payload) {
  const { data } = await apiClient.put(`/admin/resources/${id}`, payload, authConfig());
  return data;
}

export async function deleteAdminResource(id) {
  const { data } = await apiClient.delete(`/admin/resources/${id}`, authConfig());
  return data;
}

export async function getAdminPartners() {
  const { data } = await apiClient.get('/admin/partners', authConfig());
  return data;
}

export async function createAdminPartner(payload) {
  const { data } = await apiClient.post('/admin/partners', payload, authConfig());
  return data;
}

export async function updateAdminPartner(id, payload) {
  const { data } = await apiClient.put(`/admin/partners/${id}`, payload, authConfig());
  return data;
}

export async function deleteAdminPartner(id) {
  const { data } = await apiClient.delete(`/admin/partners/${id}`, authConfig());
  return data;
}

export async function getAdminSettings() {
  const { data } = await apiClient.get('/admin/settings', authConfig());
  return data;
}

export async function updateAdminSettings(settings) {
  const { data } = await apiClient.put('/admin/settings', { settings }, authConfig());
  return data;
}

export async function uploadAdminImage(file) {
  const formData = new FormData();
  formData.append('image', file);
  const token = getStoredToken();
  const { data } = await apiClient.post('/admin/upload-image', formData, {
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      'Content-Type': 'multipart/form-data',
    },
  });
  return data;
}
