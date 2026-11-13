import Link from 'next/link';
import { DOC_SECTIONS } from '../../docs/sections.js';

export function DocsIndex() {
  return (
    <div className="docs-index">
      <header className="docs-intro">
        <p className="eyebrow">Documentation</p>
        <h1>Everything about Anki Autoadd</h1>
        <p>
          Guides for using the app, references for configuration and the HTTP API, and notes for
          running and changing the code.
        </p>
      </header>

      {DOC_SECTIONS.map((section) => (
        <section className="docs-section" key={section.id}>
          <h2>{section.title}</h2>
          <p>{section.description}</p>
          <ul className="docs-cards">
            {section.pages.map((page) => (
              <li key={page.slug}>
                <Link href={`/docs/${page.slug}`}>{page.title}</Link>
                <span>{page.description}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
