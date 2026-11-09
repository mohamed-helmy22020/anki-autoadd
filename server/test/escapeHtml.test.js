import assert from 'node:assert/strict';
import test from 'node:test';
import { escapeHtml } from '../lib/escapeHtml.js';

test('escapes the five HTML-sensitive characters', () => {
  assert.equal(
    escapeHtml(`<a href="x">Tom & Jerry's</a>`),
    '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;',
  );
});

test('coerces non-strings before escaping', () => {
  assert.equal(escapeHtml(42), '42');
});
