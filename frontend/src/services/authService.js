import apiClient from './apiClient';
import { setStoredToken as setAdminToken } from './adminService';

const CUSTOMER_TOKEN_KEY = 'uteh_customer_token';

export function getCustomerToken() {
  return localStorage.getItem(CUSTOMER_TOKEN_KEY);
}

export function setCustomerToken(token) {
  if (token) {
    localStorage.setItem(CUSTOMER_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(CUSTOMER_TOKEN_KEY);
  }
}

function authConfig() {
  const token = getCustomerToken();
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
}

export async function registerCustomer(payload) {
  const { data } = await apiClient.post('/auth/register', payload);
  setCustomerToken(data.token);
  return data;
}

export async function loginCustomer(email, password) {
  const { data } = await apiClient.post('/auth/login', { email, password });
  setCustomerToken(data.token);
  // If an admin logs in from the main header, also populate admin token so /admin opens seamlessly
  if (data.user?.role === 'admin') {
    setAdminToken(data.token);
  }
  return data;
}

export async function getCurrentCustomer() {
  const { data } = await apiClient.get('/auth/me', authConfig());
  return data;
}

export async function logoutCustomer() {
  try {
    await apiClient.post('/auth/logout', {}, authConfig());
  } finally {
    setCustomerToken(null);
    setAdminToken(null);
  }
}

export async function getMyPocRequests() {
  const { data } = await apiClient.get('/customer/poc-requests', authConfig());
  return data;
}
