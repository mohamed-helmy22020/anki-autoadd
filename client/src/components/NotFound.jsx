'use client';

import Link from 'next/link';

export function NotFound() {
  return (
    <section className="empty-state">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button button-primary" href="/">
        Back to the lookup
      </Link>
    </section>
  );
}
