export const USE_MOCK = true;
export const BASE_URL = import.meta.env.VITE_API_URL || '';

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const apiClient = async (url, options = {}) => {
  const token = localStorage.getItem('skypro_token');
  const res = await fetch(`${BASE_URL}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.message || 'Ошибка запроса');
  return data;
};

export const mockRequest = async (handler) => {
  await delay(300);
  return handler();
};

export const sleep = delay;