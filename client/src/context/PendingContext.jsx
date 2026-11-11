'use client';

import { createContext, useContext } from 'react';

export const PendingContext = createContext({
  pending: [],
  enqueue: () => {},
});

export function usePending() {
  return useContext(PendingContext);
}
