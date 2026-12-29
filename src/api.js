import { vercelApi } from './vercelApi.js';

async function request(path, options = {}) {
  const res = await fetch(path, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Terjadi kesalahan (${res.status})`);
  }
  return data;
}

const serverApi = {
  me: () => request('/api/auth/me'),
  login: (body) => request('/api/auth/login', { method: 'POST', body }),
  register: (body) => request('/api/auth/register', { method: 'POST', body }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  updateProfile: (body) => request('/api/auth/profile', { method: 'PATCH', body }),
  dashboard: () => request('/api/dashboard'),
  startExam: (body) => request('/api/exams/start', { method: 'POST', body }),
  getExam: (id) => request(`/api/exams/${id}`),
  saveAnswer: (id, body) => request(`/api/exams/${id}/answer`, { method: 'PATCH', body }),
  submitExam: (id, body) => request(`/api/exams/${id}/submit`, { method: 'POST', body }),
  listQuestions: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v) qs.set(k, v);
    });
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request(`/api/questions${suffix}`);
  },
  createQuestion: (body) => request('/api/questions', { method: 'POST', body }),
  importQuestions: (questions) =>
    request('/api/questions/import', { method: 'POST', body: { questions } }),
  listParticipants: () => request('/api/admin/participants'),
};

const isVercelMode = import.meta.env.VITE_DEPLOY_TARGET === 'vercel';

export const api = isVercelMode ? vercelApi : serverApi;
