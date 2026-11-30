const configuredBase =
  typeof __APP_SERVER_URL__ === 'string' ? __APP_SERVER_URL__ : 'http://localhost:5011';

export const APP_SERVER_BASE = configuredBase.replace(/\/+$/, '');

export async function fetchJson(path, options = {}) {
  const response = await fetch(`${APP_SERVER_BASE}${path}`, options);
  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.error || `HTTP ${response.status}`);
    error.status = response.status;
    error.details = data?.details ?? null;
    throw error;
  }

  return data;
}
