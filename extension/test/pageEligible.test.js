import assert from 'node:assert/strict';
import test from 'node:test';
import { isEligiblePage, isEditableTarget } from '../lib/pageEligible.js';

test('allows ordinary http and https pages', () => {
  assert.equal(isEligiblePage('https:', 'example.com'), true);
  assert.equal(isEligiblePage('file:', ''), true);
  assert.equal(isEligiblePage('chrome:', 'example.com'), false);
});

test('detects editable targets', () => {
  assert.equal(isEditableTarget('INPUT', false), true);
  assert.equal(isEditableTarget('DIV', true), true);
  assert.equal(isEditableTarget('P', false), false);
});
