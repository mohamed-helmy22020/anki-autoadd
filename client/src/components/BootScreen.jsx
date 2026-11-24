'use client';

import { Spinner } from 'shared/components';

export function BootScreen() {
  return (
    <div className="boot-screen">
      <Spinner />
      <p>Loading settings…</p>
    </div>
  );
}
