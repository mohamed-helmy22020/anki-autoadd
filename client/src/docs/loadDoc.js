import fs from 'node:fs/promises';
import path from 'node:path';

const CALLOUT = /^> \[!(NOTE|TIP|IMPORTANT|WARNING)\]\s*$/gm;

async function docsRoot() {
  const candidates = [
    path.resolve(process.cwd(), '..', 'docs'),
    path.resolve(process.cwd(), 'docs'),
  ];

  for (const candidate of candidates) {
    try {
      await fs.access(candidate);
      return candidate;
    } catch {
      // Try the next location.
    }
  }

  throw new Error('Documentation directory not found.');
}

function labelCase(label) {
  return label.charAt(0) + label.slice(1).toLowerCase();
}

export async function loadDoc(file) {
  const root = await docsRoot();
  // The docs live outside the client workspace; trace only this directory.
  const markdown = await fs.readFile(
    /* turbopackIgnore: true */ path.join(/* turbopackIgnore: true */ root, file),
    'utf8',
  );

  // GitHub callouts render as blockquotes; turn the marker into bold text.
  return markdown.replace(CALLOUT, (_, label) => `> **${labelCase(label)}**`);
}
