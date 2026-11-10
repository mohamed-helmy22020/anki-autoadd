'use client';

import { Suspense } from 'react';
import WordClient from './WordClient.jsx';

export default function WordRoute() {
  return (
    <Suspense fallback={<p className="word-page">Loading…</p>}>
      <WordClient />
    </Suspense>
  );
}
