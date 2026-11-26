import assert from 'node:assert/strict';
import test from 'node:test';
import { SETTINGS_KEY } from 'shared/storage';
import { watchSentenceLinks } from '../lib/watchSentenceLinks.js';
import { linkAnchor } from './helpers/index.js';

function setup(raw) {
  const listeners = [];
  let onChange;
  globalThis.document = {
    addEventListener: (type, fn) => listeners.push(fn),
    removeEventListener: (type, fn) => {
      const index = listeners.indexOf(fn);
      if (index >= 0) listeners.splice(index, 1);
    },
  };
  globalThis.location = { href: 'https://example.com/page' };
  globalThis.chrome = {
    storage: {
      local: { get: async (key) => ({ [key]: raw }) },
      onChanged: { addListener: (fn) => { onChange = fn; } },
    },
  };
  const opened = [];
  watchSentenceLinks((text) => opened.push(text));
  return {
    listeners,
    opened,
    change: (value) => onChange({ [SETTINGS_KEY]: { newValue: value } }, 'local'),
  };
}

function cleanup() {
  delete globalThis.document;
  delete globalThis.location;
  delete globalThis.chrome;
}

const flush = () => new Promise((resolve) => setImmediate(resolve));

function clickEvent() {
  return {
    target: linkAnchor('go', 'http://localhost:3000/sentence/test'),
    button: 0,
    preventDefault() { this.defaultPrevented = true; },
    stopImmediatePropagation() { this.stopped = true; },
  };
}

test('does not intercept while the stored preference is off', async () => {
  const state = setup(JSON.stringify({ interceptSentenceLinks: false }));
  try {
    await flush();
    assert.equal(state.listeners.length, 0);
    state.change(JSON.stringify({ interceptSentenceLinks: true }));
    assert.equal(state.listeners.length, 1);
    const event = clickEvent();
    state.listeners[0](event);
    assert.equal(event.defaultPrevented, true);
    assert.deepEqual(state.opened, ['test']);
  } finally {
    cleanup();
  }
});

test('stops intercepting when the preference turns off', async () => {
  const state = setup(JSON.stringify({ interceptSentenceLinks: true }));
  try {
    await flush();
    assert.equal(state.listeners.length, 1);
    state.change(JSON.stringify({ interceptSentenceLinks: false }));
    assert.equal(state.listeners.length, 0);
  } finally {
    cleanup();
  }
});
