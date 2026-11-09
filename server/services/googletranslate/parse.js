export function parseGoogleTranslation(data) {
  const segments = Array.isArray(data?.[0]) ? data[0] : [];
  return segments
    .map((segment) => (Array.isArray(segment) ? String(segment[0] ?? '') : ''))
    .join('')
    .trim();
}
