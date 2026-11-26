import assert from 'node:assert/strict';
import test from 'node:test';
import { appendOverlay } from '../lib/appendOverlay.js';

function overlay() {
  const properties = [];
  return {
    properties,
    element: {
      style: {
        setProperty: (name, value, priority) => properties.push([name, value, priority]),
      },
    },
  };
}

function setup(stage) {
  const appended = [];
  globalThis.document = {
    body: { appendChild: (element) => appended.push(['body', element]) },
    querySelector: (selector) => (selector === '.vpe-stage' ? stage : null),
  };
  return appended;
}

test('appends overlays to the player stage and forces them visible', () => {
  const appended = [];
  const stage = { appendChild: (element) => appended.push(['stage', element]) };
  setup(stage);
  const { element, properties } = overlay();
  try {
    appendOverlay(element);
    assert.deepEqual(appended, [['stage', element]]);
    assert.deepEqual(properties, [['display', 'block', 'important']]);
  } finally {
    delete globalThis.document;
  }
});

test('falls back to the body outside the player', () => {
  const appended = setup(null);
  const { element, properties } = overlay();
  try {
    appendOverlay(element);
    assert.deepEqual(appended, [['body', element]]);
    assert.deepEqual(properties, [['display', 'block', 'important']]);
  } finally {
    delete globalThis.document;
  }
});
