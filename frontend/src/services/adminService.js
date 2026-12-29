import apiClient from './apiClient';

const TOKEN_KEY = 'uteh_admin_token';
const USER_CACHE_KEY = 'uteh_admin_user';
const STATS_CACHE_KEY = 'uteh_admin_stats';

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_CACHE_KEY);
    localStorage.removeItem(STATS_CACHE_KEY);
  }
}

export function getCachedAdminUser() {
  try {
    const raw = localStorage.getItem(USER_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCachedAdminUser(user) {
  if (user) {
    localStorage.setItem(USER_CACHE_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(USER_CACHE_KEY);
  }
}

export function getCachedAdminStats() {
  try {
    const raw = localStorage.getItem(STATS_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCachedAdminStats(stats) {
  if (stats) {
    localStorage.setItem(STATS_CACHE_KEY, JSON.stringify(stats));
  } else {
    localStorage.removeItem(STATS_CACHE_KEY);
  }
}

function authConfig() {
  const token = getStoredToken();
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}

export async function adminLogin(email, password) {
  const { data } = await apiClient.post('/admin/login', { email, password });
  setStoredToken(data.token);
  setCachedAdminUser(data.user);
  return data;
}

export async function adminMe() {
  const { data } = await apiClient.get('/admin/me', authConfig());
  if (data?.user) setCachedAdminUser(data.user);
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
  if (data) setCachedAdminStats(data);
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

export async function updatePocRequest(id, payload) {
  const { data } = await apiClient.patch(
    `/admin/poc-requests/${id}`,
    payload,
    authConfig()
  );
  return data;
}

export async function deletePocRequest(id) {
  const { data } = await apiClient.delete(`/admin/poc-requests/${id}`, authConfig());
  return data;
}

export async function getAdminContactMessages(params = {}) {
  const { data } = await apiClient.get('/admin/contact-messages', {
    ...authConfig(),
    params,
  });
  return data;
}

export async function updateContactStatus(id, status) {
  const { data } = await apiClient.patch(
    `/admin/contact-messages/${id}`,
    { status },
    authConfig()
  );
  return data;
}

export async function deleteContactMessage(id) {
  const { data } = await apiClient.delete(`/admin/contact-messages/${id}`, authConfig());
  return data;
}

export async function replyContactMessage(id, reply_message) {
  const { data } = await apiClient.post(
    `/admin/contact-messages/${id}/reply`,
    { reply_message },
    authConfig()
  );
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

export async function getAdminLayout() {
  const { data } = await apiClient.get('/admin/layout', authConfig());
  return data;
}

export async function saveAdminLayout(sections) {
  const { data } = await apiClient.put('/admin/layout', { sections }, authConfig());
  return data;
}

export async function resetAdminLayout() {
  const { data } = await apiClient.post('/admin/layout/reset', {}, authConfig());
  return data;
}

export async function getAdminUsers() {
  const { data } = await apiClient.get('/admin/users', authConfig());
  return data;
}

export async function createAdminUser(payload) {
  const { data } = await apiClient.post('/admin/users', payload, authConfig());
  return data;
}

export async function updateAdminUser(id, payload) {
  const { data } = await apiClient.patch(`/admin/users/${id}`, payload, authConfig());
  return data;
}

export async function deleteAdminUser(id) {
  const { data } = await apiClient.delete(`/admin/users/${id}`, authConfig());
  return data;
}
