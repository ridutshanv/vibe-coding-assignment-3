const PRODUCTION_API_BASE = 'https://vibe-coding-assignment-3-backend.vercel.app';
const BASE = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? PRODUCTION_API_BASE : '')).replace(/\/$/, '');

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `Request failed (${res.status})`);
  }
  return res.json();
}

export const apiClient = {
  async login(email, password, role) {
    return request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role }),
    });
  },

  async listBusinesses() {
    return request('/api/businesses');
  },

  async createBusiness(data) {
    return request('/api/businesses', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async listWorkers(businessId) {
    const q = businessId ? `?business_id=${businessId}` : '';
    return request(`/api/workers${q}`);
  },

  async createWorker(data) {
    return request('/api/workers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async listShifts(businessId) {
    const q = businessId ? `?business_id=${businessId}` : '';
    return request(`/api/shifts${q}`);
  },

  async createShift(data) {
    return request('/api/shifts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async publishShifts(businessId) {
    return request('/api/shifts/publish', {
      method: 'POST',
      body: JSON.stringify({ business_id: businessId }),
    });
  },

  async getAvailability(workerId) {
    return request(`/api/availability?worker_id=${workerId}`);
  },

  async setAvailability(workerId, days) {
    return request('/api/availability', {
      method: 'PUT',
      body: JSON.stringify({ worker_id: workerId, days }),
    });
  },

  async listSwaps() {
    return request('/api/swaps');
  },

  async createSwap(data) {
    return request('/api/swaps', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};