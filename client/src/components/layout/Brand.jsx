'use client';

import Link from 'next/link';

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Anki Autoadd home">
      <span className="brand-mark" aria-hidden="true">
        A
      </span>
      <span className="brand-text">
        Anki <strong>Autoadd</strong>
      </span>
    </Link>
  );
}
