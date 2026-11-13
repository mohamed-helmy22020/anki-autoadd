import Link from 'next/link';
import { DOC_SECTIONS } from '../../docs/sections.js';

export function DocsNav({ current }) {
  return (
    <nav className="docs-nav" aria-label="Documentation">
      {DOC_SECTIONS.map((section) => (
        <div className="docs-nav-group" key={section.id}>
          <p className="docs-nav-title">{section.title}</p>
          <ul>
            {section.pages.map((page) => {
              const active = page.slug === current;
              return (
                <li key={page.slug}>
                  <Link
                    href={`/docs/${page.slug}`}
                    className={active ? 'is-current' : undefined}
                    aria-current={active ? 'page' : undefined}
                  >
                    {page.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
