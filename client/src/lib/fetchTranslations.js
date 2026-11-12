import { cacheLife } from 'next/cache';

const BASE = 'http://localhost:3001';

const PROVIDERS = {
  bing: '/api/bing-translate',
  google: '/api/google-translate',
  libre: '/api/translate',
};

function searchParams({ word, source, target, alternatives = 3 }, name) {
  const params = new URLSearchParams({ q: word, source, target });
  if (name === 'libre') {
    params.set('alternatives', String(alternatives));
  }
  return params;
}

async function fetchProvider(name, args) {
  const response = await fetch(`${BASE}${PROVIDERS[name]}?${searchParams(args, name)}`);
  return response.ok ? await response.json() : null;
}

async function fetchProviders(names, args) {
  const entries = await Promise.allSettled(names.map((name) => fetchProvider(name, args)));
  const result = {};
  entries.forEach((entry, index) => {
    result[names[index]] = entry.status === 'fulfilled' ? entry.value : null;
  });
  return result;
}

async function fetchTranslationsCached(args) {
  'use cache';
  cacheLife({ revalidate: 7 * 24 * 60 * 60, expire: 7 * 24 * 60 * 60 });

  return fetchProviders(Object.keys(PROVIDERS), args);
}

export async function fetchTranslations(args) {
  const cached = await fetchTranslationsCached(args);
  const missing = Object.keys(PROVIDERS).filter((name) => !cached[name]);
  if (missing.length === 0) return cached;

  const fresh = await fetchProviders(missing, args);
  const merged = { ...cached, ...fresh };

  merged.error =
    merged.libre || merged.google || merged.bing ? null : 'Translation failed.';

  return merged;
}
