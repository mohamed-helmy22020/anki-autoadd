import { config } from '../../config/index.js';
import { fetchJson, HttpError } from '../../lib/http.js';

let requestId = 0;

export async function rpc(method, params = {}, { timeout = 15000 } = {}) {
  const headers = { 'Content-Type': 'application/json' };

  if (config.ankiConnect.apiKey) {
    headers.Authorization = `Bearer ${config.ankiConnect.apiKey}`;
  }

  const { response, data } = await fetchJson(`${config.ankiConnect.url}/api/v1`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: String(++requestId),
      method,
      params,
    }),
    timeout,
    service: 'Anki-Connect',
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new HttpError(502, 'Anki-Connect rejected the configured API key.');
    }
    if (response.status === 403) {
      throw new HttpError(502, 'Anki-Connect rejected the request origin.');
    }
    throw new HttpError(502, `Anki-Connect returned HTTP ${response.status}.`);
  }

  if (data?.error) {
    throw new HttpError(
      502,
      `Anki-Connect: ${data.error.message || 'unknown error'}`,
      { type: data.error.data?.type ?? null },
    );
  }

  return data?.result;
}
