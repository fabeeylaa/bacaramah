const BASE = '/api';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, { method = 'GET', body, form } = {}) {
  const options = { method, credentials: 'include', headers: {} };

  if (form) {
    // FormData: jangan set Content-Type, browser yang isi
    options.body = form;
  } else if (body !== undefined) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(`${BASE}${path}`, options);
  } catch {
    throw new ApiError('Tidak bisa terhubung ke server. Coba lagi.', 0);
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    // respons tanpa isi
  }

  if (!res.ok) {
    throw new ApiError(data?.message || 'Terjadi kesalahan. Coba lagi.', res.status);
  }
  return data;
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  del: (path) => request(path, { method: 'DELETE' }),
  upload: (path, form) => request(path, { method: 'POST', form }),
};