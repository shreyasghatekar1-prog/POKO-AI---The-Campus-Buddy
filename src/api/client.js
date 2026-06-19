const API_BASE = import.meta.env.VITE_API_URL ?? '';
const DIRECT_BACKEND = 'http://127.0.0.1:8000';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(url, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = isFormData
    ? { ...options.headers }
    : { 'Content-Type': 'application/json', ...options.headers };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    let detail = response.statusText;
    try {
      const body = await response.json();
      detail = body.detail ?? body.message ?? detail;
    } catch {
      /* ignore parse errors */
    }
    throw new ApiError(
      typeof detail === 'string' ? detail : JSON.stringify(detail),
      response.status
    );
  }

  if (response.status === 204) return null;
  return response.json();
}

export async function apiFetch(path, options = {}) {
  const urls = API_BASE
    ? [`${API_BASE}${path}`]
    : [`${path}`, `${DIRECT_BACKEND}${path}`];

  let lastError;

  for (const url of urls) {
    try {
      return await request(url, options);
    } catch (err) {
      lastError = err;
      const isNetwork =
        err instanceof TypeError ||
        err.message === 'Failed to fetch' ||
        err.message?.includes('NetworkError');
      if (!isNetwork) throw err;
    }
  }

  throw new ApiError(
    lastError?.message === 'Failed to fetch'
      ? 'Cannot reach the backend. Start uvicorn on port 8000, then click Retry.'
      : lastError?.message ?? 'Request failed',
    0
  );
}
