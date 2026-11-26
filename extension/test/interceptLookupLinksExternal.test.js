import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanup, playerAnchor, setup } from './helpers/index.js';

test('leaves other word-link templates to navigate normally', () => {
  const { event, opened, getListener } = setup(playerAnchor('Or', 'http://example.com/Or'));
  try {
    getListener()(event);
    assert.equal(event.defaultPrevented, false);
    assert.equal(event.stopped, undefined);
    assert.deepEqual(opened, []);
  } finally {
    cleanup();
  }
});
