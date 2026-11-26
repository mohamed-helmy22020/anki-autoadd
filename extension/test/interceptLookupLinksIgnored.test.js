import assert from 'node:assert/strict';
import test from 'node:test';
import { cleanup, playerAnchor, setup } from './helpers/index.js';

test('leaves right clicks and modified clicks alone', () => {
  for (const overrides of [{ button: 2 }, { ctrlKey: true }, { defaultPrevented: true }]) {
    const { event, opened, getListener } = setup(playerAnchor('word'), overrides);
    try {
      getListener()(event);
      assert.equal(event.defaultPrevented, overrides.defaultPrevented ?? false);
      assert.equal(event.stopped, undefined);
      assert.deepEqual(opened, []);
    } finally {
      cleanup();
    }
  }
});

test('leaves download links alone', () => {
  const anchor = playerAnchor('word', 'http://localhost:3000/sentence/word', true);
  const { event, opened, getListener } = setup(anchor);
  try {
    getListener()(event);
    assert.equal(event.defaultPrevented, false);
    assert.equal(event.stopped, undefined);
    assert.deepEqual(opened, []);
  } finally {
    cleanup();
  }
});
