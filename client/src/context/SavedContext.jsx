'use client';

import { createContext, useContext } from 'react';

export const SavedContext = createContext({
  saved: [],
  save: () => {},
  remove: () => {},
  update: () => {},
  clearAll: () => {},
  addOne: () => {},
  addAll: () => {},
  refresh: () => {},
});

export function useSaved() {
  return useContext(SavedContext);
}
