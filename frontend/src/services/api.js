import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';
const TOKEN_STORAGE_KEY = 'kamal_yojana_jwt';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function getAuthToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setAuthToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    }
  } catch {
    // Ignore storage errors
  }
}

export function clearAuthToken() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function mapBackendSchemeToCard(item) {
  return {
    id: item.slug || String(item.id),
    slug: item.slug || String(item.id),
    backendId: item.id,
    category: item.category?.nameEn || 'General',
    categorySlug: item.category?.slug || '',
    state: item.stateScope || 'All India',
    ageGroup: item.ageGroup || 'All Ages',
    incomeGroup: item.incomeGroup || 'As per official norms',
    genderEligibility: item.genderEligibility || 'All',
    nameEn: item.nameEn,
    nameHi: item.nameHi,
    summaryEn: item.summaryEn,
    summaryHi: item.summaryHi,
    benefitsEn: item.benefitsEn || item.summaryEn,
    benefitsHi: item.benefitsHi || item.summaryHi,
    eligibilityEn: item.eligibilityEn,
    eligibilityHi: item.eligibilityHi,
    processEn: item.applicationProcessEn || '',
    processHi: item.applicationProcessHi || '',
    docs: Array.isArray(item.requiredDocuments) ? item.requiredDocuments : [],
    officialUrl: item.officialUrl,
    officialDomain: item.officialDomain,
    sourceAuthority: item.sourceAuthority || item.officialDomain,
    lastUpdated: item.lastVerifiedAt || (item.updatedAt ? String(item.updatedAt).slice(0, 10) : ''),
  };
}

export async function fetchHealth() {
  const { data } = await apiClient.get('/health');
  return data;
}

export async function fetchCategories() {
  const { data } = await apiClient.get('/categories');
  return data;
}

export async function fetchSchemes(params = {}) {
  const { data } = await apiClient.get('/schemes', { params });
  return data;
}

export async function searchSchemes(params = {}) {
  const { data } = await apiClient.get('/schemes/search', { params });
  return data;
}

export async function fetchSchemeBySlug(idOrSlug) {
  const { data } = await apiClient.get(`/schemes/${encodeURIComponent(idOrSlug)}`);
  return data;
}

export async function registerUser(payload) {
  const { data } = await apiClient.post('/auth/register', payload);
  if (data?.token) setAuthToken(data.token);
  return data;
}

export async function loginUser(payload) {
  const { data } = await apiClient.post('/auth/login', payload);
  if (data?.token) setAuthToken(data.token);
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await apiClient.get('/auth/me');
  return data;
}

export async function fetchSavedSchemes() {
  const { data } = await apiClient.get('/saved-schemes');
  return data;
}

export async function saveScheme(schemeId, notes = '') {
  const { data } = await apiClient.post('/saved-schemes', { schemeId, notes });
  return data;
}

export async function removeSavedScheme(schemeId) {
  await apiClient.delete(`/saved-schemes/${schemeId}`);
}

export async function fetchAdminDashboard() {
  const { data } = await apiClient.get('/admin/dashboard');
  return data;
}

export default apiClient;
