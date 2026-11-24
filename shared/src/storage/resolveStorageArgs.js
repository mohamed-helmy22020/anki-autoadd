import { isStorageAdapter } from './interface.js';
import { createLocalStorageAdapter } from './localStorageAdapter.js';

export function splitStorageArgs(args) {
  let storage = createLocalStorageAdapter();
  const rest = [];
  for (const arg of args ?? []) {
    if (isStorageAdapter(arg)) storage = arg;
    else rest.push(arg);
  }
  return { storage, rest };
}
