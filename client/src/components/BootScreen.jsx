'use client';

import { Spinner } from './ui/icons/index.js';

export function BootScreen() {
  return (
    <div className="boot-screen">
      <Spinner />
      <p>Loading settings…</p>
    </div>
  );
}
