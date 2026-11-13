import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { nodeText } from './nodeText.js';
import { resolveHref } from './resolveHref.js';
import { slugify } from './slugify.js';

function heading(Tag) {
  return function Heading({ node, children }) {
    return <Tag id={slugify(nodeText(node))}>{children}</Tag>;
  };
}

const HEADINGS = {
  h1: heading('h1'),
  h2: heading('h2'),
  h3: heading('h3'),
  h4: heading('h4'),
};

export function Markdown({ markdown, file }) {
  const components = {
    ...HEADINGS,
    a({ href, children }) {
      const target = resolveHref(file, href);
      if (!target) return <span>{children}</span>;
      if (target.startsWith('/')) {
        return <Link href={target}>{children}</Link>;
      }
      const external = /^https?:/.test(target);
      return (
        <a href={target} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {children}
        </a>
      );
    },
    table({ children }) {
      return (
        <div className="docs-table">
          <table>{children}</table>
        </div>
      );
    },
  };

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {markdown}
    </ReactMarkdown>
  );
}
