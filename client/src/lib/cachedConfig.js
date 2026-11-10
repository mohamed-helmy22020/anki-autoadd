import { cacheLife } from 'next/cache';

export async function getCachedConfig() {
  'use cache';
  cacheLife({ revalidate: 300, expire: 300 });

  try {
    const response = await fetch('http://localhost:3001/api/config');
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}



export async function getCachedHealth() {
  'use cache';
  cacheLife({ revalidate: 300, expire: 300 });

  try {
    const response = await fetch('http://localhost:3001/api/health');
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
