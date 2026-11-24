import { fetchJson } from './appServer.js';

export function health() {
  return fetchJson('/api/health');
}

export function config() {
  return fetchJson('/api/config');
}
