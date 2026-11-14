import assert from 'node:assert/strict';
import test from 'node:test';
import { createCache } from '../src/app/api/ai-translate/cache.js';

test('returns a cached translation for the same key', async () => {
  const cache = createCache();
  let calls = 0;
  const factory = async () => {
    calls += 1;
    return 'translated';
  };

  assert.equal(await cache.get('hello|en|ar', factory), 'translated');
  assert.equal(await cache.get('hello|en|ar', factory), 'translated');
  assert.equal(calls, 1);
});

test('does not cache failures', async () => {
  const cache = createCache();
  let calls = 0;

  await assert.rejects(
    cache.get('fail', async () => {
      calls += 1;
      throw new Error('provider down');
    }),
    /provider down/,
  );

  assert.equal(
    await cache.get('fail', async () => {
      calls += 1;
      return 'recovered';
    }),
    'recovered',
  );
  assert.equal(calls, 2);
});

test('expires entries after the TTL', async () => {
  const cache = createCache(5);
  let calls = 0;
  const factory = async () => {
    calls += 1;
    return calls;
  };

  assert.equal(await cache.get('key', factory), 1);
  await new Promise((resolve) => setTimeout(resolve, 15));
  assert.equal(await cache.get('key', factory), 2);
});
