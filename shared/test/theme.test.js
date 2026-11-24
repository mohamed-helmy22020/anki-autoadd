import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveTheme, toggleTheme } from '../src/theme/theme.js';

test('uses a stored light or dark theme', () => {
  assert.equal(resolveTheme('light', 'dark'), 'light');
  assert.equal(resolveTheme('dark', 'light'), 'dark');
});

test('falls back to the system theme', () => {
  assert.equal(resolveTheme(null, 'dark'), 'dark');
  assert.equal(resolveTheme(null, 'light'), 'light');
  assert.equal(resolveTheme('sepia', 'dark'), 'dark');
});

test('toggles between light and dark', () => {
  assert.equal(toggleTheme('light'), 'dark');
  assert.equal(toggleTheme('dark'), 'light');
});
