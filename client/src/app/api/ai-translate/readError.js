export async function providerError(response, name) {
  let detail = '';

  try {
    const data = await response.json();
    const message = data?.error?.message || data?.error || data?.message;
    if (message) detail = ` ${String(message)}`;
  } catch {
    // The provider did not send JSON; the status code is enough.
  }

  return new Error(`${name} returned HTTP ${response.status}.${detail}`);
}
