import { findDocByFile } from './findDoc.js';

export function normalizeDocPath(fromFile, href) {
  const stack = fromFile.split('/').slice(0, -1);

  for (const part of href.split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') stack.pop();
    else stack.push(part);
  }

  return stack.join('/');
}

export function resolveHref(fromFile, href) {
  if (!href) return null;
  if (/^(https?:|mailto:)/.test(href)) return href;
  if (href.startsWith('#')) return href;

  const [target, hash] = href.split('#');
  if (!target.endsWith('.md')) return null;

  const path = normalizeDocPath(fromFile, target);
  if (path === 'README.md') return `/docs${hash ? `#${hash}` : ''}`;

  const doc = findDocByFile(path);
  if (!doc) return null;

  return `/docs/${doc.slug}${hash ? `#${hash}` : ''}`;
}
