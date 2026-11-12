'use client';

import { createContext, useContext } from 'react';

export const PendingContext = createContext({
  pending: [],
  enqueue: () => {},
  remove: () => {},
  update: () => {},
  process: () => {},
  refresh: () => {},
});

export function usePending() {
  return useContext(PendingContext);
}
