export async function getCachedLanguages() {
  'use cache';

  try {
    const response = await fetch('http://localhost:3001/api/languages');
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}
