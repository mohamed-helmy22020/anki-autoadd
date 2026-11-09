export function uniqueAlternatives(translatedText, candidates, limit) {
  const seen = new Set([translatedText]);
  const result = [];

  for (const candidate of candidates) {
    const value = typeof candidate === 'string' ? candidate.trim() : '';
    if (!value || seen.has(value)) continue;

    seen.add(value);
    result.push(value);

    if (result.length >= limit) break;
  }

  return result;
}
