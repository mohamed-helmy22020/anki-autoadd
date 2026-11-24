export class ApiError extends Error {
  constructor(message, status = 0, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

async function readBody(response) {
  const text = await response.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export async function request(url, options = {}) {
  let response;

  try {
    response = await fetch(url, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Could not reach the app server. Is it running?');
  }

  const data = await readBody(response);

  if (!response.ok) {
    throw new ApiError(
      data?.error || `The request failed with HTTP ${response.status}.`,
      response.status,
      data?.details ?? null,
    );
  }

  return data;
}
