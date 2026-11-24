import assert from 'node:assert/strict';
import test from 'node:test';
import { findAiPreset } from '../src/settings/aiPresets.js';

test('finds the preset matching provider and base URL', () => {
  assert.equal(
    findAiPreset({ aiProvider: 'ollama', aiBaseUrl: 'http://localhost:11434/' }).key,
    'ollama',
  );
  assert.equal(
    findAiPreset({ aiProvider: 'openai', aiBaseUrl: 'https://api.openai.com/v1' }).key,
    'openai',
  );
  assert.equal(
    findAiPreset({ aiProvider: 'openai', aiBaseUrl: 'https://api.groq.com/openai/v1' }).key,
    'groq',
  );
});

test('falls back to custom for an unknown endpoint', () => {
  assert.equal(
    findAiPreset({ aiProvider: 'openai', aiBaseUrl: 'https://example.com/v1' }).key,
    'custom',
  );
});
