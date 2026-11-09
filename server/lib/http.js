export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.details = details;
  }
}

/**
 * Fetch JSON from an upstream service and turn network/parse failures into
 * errors that are safe to show in the UI.
 */
export async function fetchJson(url, { method = 'GET', headers, body, timeout = 15000, service }) {
  let response;

  try {
    response = await fetch(url, {
      method,
      headers,
      body,
      signal: AbortSignal.timeout(timeout),
    });
  } catch (error) {
    const reason =
      error.name === 'TimeoutError'
        ? `timed out after ${Math.round(timeout / 1000)}s`
        : error.cause?.code || error.message;
    throw new HttpError(502, `${service} is not reachable at ${url} (${reason}).`);
  }

  const text = await response.text();
  let data = null;

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw new HttpError(502, `${service} returned a response that was not JSON.`);
    }
  }

  return { response, data };
}
