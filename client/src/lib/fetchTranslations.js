import { cacheLife } from 'next/cache';

async function fetchTranslationsCached({ word, source, target, alternatives = 3 }) {
  'use cache';
  cacheLife({ revalidate: 7 * 24 * 60 * 60, expire: 7 * 24 * 60 * 60 });

  const base = 'http://localhost:3001';
  const params = new URLSearchParams({
    q: word,
    source,
    target,
    alternatives: String(alternatives),
  });
  const googleParams = new URLSearchParams({ q: word, source, target });

  const [libreResult, googleResult] = await Promise.allSettled([
    fetch(`${base}/api/translate?${params}`),
    fetch(`${base}/api/google-translate?${googleParams}`),
  ]);

  let libre = null;
  if (libreResult.status === 'fulfilled' && libreResult.value.ok) {
    libre = await libreResult.value.json();
  }

  let google = null;
  if (googleResult.status === 'fulfilled' && googleResult.value.ok) {
    google = await googleResult.value.json();
  }

  let error = null;
  if (!libre && !google) {
    error = 'Translation failed.';
  }

  return { libre, google, error };
}

async function fetchTranslationsUncached({ word, source, target, alternatives = 3 }) {
  const base = 'http://localhost:3001';
  const params = new URLSearchParams({
    q: word,
    source,
    target,
    alternatives: String(alternatives),
  });
  const googleParams = new URLSearchParams({ q: word, source, target });

  const [libreResult, googleResult] = await Promise.allSettled([
    fetch(`${base}/api/translate?${params}`),
    fetch(`${base}/api/google-translate?${googleParams}`),
  ]);

  let libre = null;
  if (libreResult.status === 'fulfilled' && libreResult.value.ok) {
    libre = await libreResult.value.json();
  }

  let google = null;
  if (googleResult.status === 'fulfilled' && googleResult.value.ok) {
    google = await googleResult.value.json();
  }

  let error = null;
  if (!libre && !google) {
    error = 'Translation failed.';
  }

  return { libre, google, error };
}

export async function fetchTranslations(args) {
  const cached = await fetchTranslationsCached(args);
  // Re-fetch when LibreTranslate was unavailable so a later search picks it up.
  if (!cached.libre) {
    return fetchTranslationsUncached(args);
  }
  return cached;
}
