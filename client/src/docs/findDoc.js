import { DOC_SECTIONS } from './sections.js';

export const DOCS = DOC_SECTIONS.flatMap((section) =>
  section.pages.map((page) => ({ ...page, section: section.id })),
);

export function findDoc(slug) {
  return DOCS.find((doc) => doc.slug === slug) ?? null;
}

export function findDocByFile(file) {
  return DOCS.find((doc) => doc.file === file) ?? null;
}
