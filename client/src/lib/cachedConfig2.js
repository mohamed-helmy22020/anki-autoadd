import { cacheLife } from 'next/cache';

export async function getCachedConfig2() {
  'use cache';
  cacheLife({ revalidate: 60, expire: 60 });

  try {
    const response = await fetch('http://localhost:3001/api/config');
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
