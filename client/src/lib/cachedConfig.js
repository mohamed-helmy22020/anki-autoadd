import { cacheLife } from 'next/cache';
import { APP_SERVER_URL } from './appServerUrl.js';

export async function getCachedConfig() {
  'use cache';
  cacheLife({ revalidate: 300, expire: 300 });

  try {
    const response = await fetch(`${APP_SERVER_URL}/api/config`);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}


