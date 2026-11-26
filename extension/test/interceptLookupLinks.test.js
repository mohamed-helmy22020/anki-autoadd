import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanup, linkAnchor, playerAnchor, setup } from './helpers/index.js';

test('opens a player word link in place and cancels navigation', () => {
  const href = 'https://127.0.0.1:3000/sentence/It%27s';
  const { event, opened, getListener } = setup(playerAnchor("It's", href));
  try {
    getListener()(event);
    assert.equal(event.defaultPrevented, true);
    assert.equal(event.stopped, true);
    assert.deepEqual(opened, [{ text: "It's", rect: { left: 10, top: 20 } }]);
  } finally {
    cleanup();
  }
});

test('opens an ordinary sentence link using its path text', () => {
  const href = 'http://localhost:3000/sentence/test';
  const { event, opened, getListener } = setup(linkAnchor('go', href));
  try {
    getListener()(event);
    assert.equal(event.defaultPrevented, true);
    assert.equal(event.stopped, true);
    assert.deepEqual(opened, [{ text: 'test', rect: { left: 10, top: 20 } }]);
  } finally {
    cleanup();
  }
});
