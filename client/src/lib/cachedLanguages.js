import { cacheLife } from 'next/cache';

export async function getCachedLanguages() {
  'use cache';
  cacheLife({ revalidate: 7 * 24 * 60 * 60, expire: 7 * 24 * 60 * 60 });

  try {
    const response = await fetch('http://localhost:3001/api/languages');
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
