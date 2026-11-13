import { notFound } from 'next/navigation';
import { DocPage } from '../../../components/docs/DocPage.jsx';
import { DOCS, findDoc } from '../../../docs/index.js';
import { loadDoc } from '../../../docs/loadDoc.js';

// Markdown is local and small, so wait for it instead of streaming. Streaming
// would send the shell first and force an unknown slug to answer 200.
export const instant = false;

export function generateStaticParams() {
  return DOCS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = findDoc(slug);
  return doc ? { title: `${doc.title} · Anki Autoadd docs`, description: doc.description } : {};
}

export default async function DocsPage({ params }) {
  const { slug } = await params;
  const doc = findDoc(slug);

  if (!doc) notFound();

  const markdown = await loadDoc(doc.file);

  return <DocPage doc={doc} markdown={markdown} />;
}
