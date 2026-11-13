import Link from 'next/link';
import { DOC_SECTIONS } from '../../docs/sections.js';
import { Markdown } from '../../docs/Markdown.jsx';
import { DocsNav } from './DocsNav.jsx';

export function DocPage({ doc, markdown }) {
  const section = DOC_SECTIONS.find((entry) => entry.id === doc.section);

  return (
    <div className="docs">
      <aside className="docs-sidebar">
        <Link href="/docs" className="back-link">
          All documentation
        </Link>
        <DocsNav current={doc.slug} />
      </aside>

      <article className="docs-body">
        {section && <p className="eyebrow">{section.title}</p>}
        <Markdown markdown={markdown} file={doc.file} />
      </article>
    </div>
  );
}
