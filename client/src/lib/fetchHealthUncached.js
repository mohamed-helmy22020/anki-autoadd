import { APP_SERVER_URL } from './appServerUrl.js';

export async function fetchHealth() {
  try {
    const response = await fetch(`${APP_SERVER_URL}/api/health`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
