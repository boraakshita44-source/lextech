import test from 'node:test';
import assert from 'node:assert/strict';

import { createHybridRetriever } from '../server/rag/hybrid.js';

function stubFetch(handler) {
  return async (url, options = {}) => handler(url, options);
}

function okResponse(body) {
  return { ok: true, status: 200, json: async () => body };
}

const GOOD_HIT = {
  id: 'c-1',
  source: 'kb-sw-patent-us-alice',
  title: 'Alice',
  page: 1,
  score: 0.032,
  bm25: 9.1,
  cosine: 0.62,
  evidence: 'Software is patentable when the claim recites a specific technical improvement.',
};

test('no sidecar configured: reports unavailable and returns no evidence', async () => {
  const retriever = createHybridRetriever({ baseUrl: '' });
  const result = await retriever.search('can we patent software');
  assert.equal(result.available, false);
  assert.equal(result.reason, 'not_configured');
  assert.deepEqual(result.hits, []);
  assert.equal(retriever.status().configured, false);
});

test('maps a grounded sidecar answer and renumbers citations', async () => {
  const retriever = createHybridRetriever({
    baseUrl: 'http://127.0.0.1:8001/',
    fetchImpl: stubFetch(async () =>
      okResponse({
        answerable: true,
        mode: 'hybrid',
        counts: { lexical: 2, semantic: 4 },
        hits: [GOOD_HIT, { ...GOOD_HIT, id: 'c-2', source: 'kb-oss-licensing-matrix', page: 2, n: 7 }],
      }),
    ),
  });

  const result = await retriever.search('agpl saas', { topK: 2 });
  assert.equal(result.available, true);
  assert.equal(result.answerable, true);
  assert.equal(result.hits.length, 2);
  assert.equal(result.hits[0].n, 1);
  assert.equal(result.hits[1].n, 2);
  assert.equal(result.hits[1].source, 'kb-oss-licensing-matrix');
});

test('a non-answerable result never exposes quoted evidence', async () => {
  const retriever = createHybridRetriever({
    baseUrl: 'http://127.0.0.1:8001',
    fetchImpl: stubFetch(async () => okResponse({ answerable: false, reason: 'no_relevant_passage', hits: [GOOD_HIT] })),
  });

  const result = await retriever.search('best pizza recipe in Naples');
  assert.equal(result.available, true);
  assert.equal(result.answerable, false);
  assert.equal(result.reason, 'no_relevant_passage');
  assert.deepEqual(result.hits, []);
});

test('drops malformed hits instead of forwarding them', async () => {
  const retriever = createHybridRetriever({
    baseUrl: 'http://127.0.0.1:8001',
    fetchImpl: stubFetch(async () =>
      okResponse({
        answerable: true,
        hits: [
          { ...GOOD_HIT, source: '' },
          { ...GOOD_HIT, evidence: 'too short' },
          { ...GOOD_HIT, id: 'c-3', source: 'kb-license-compatibility' },
        ],
      }),
    ),
  });

  const result = await retriever.search('license compatibility');
  assert.equal(result.hits.length, 1);
  assert.equal(result.hits[0].source, 'kb-license-compatibility');
});

test('timeout returns unavailable and does not throw', async () => {
  const retriever = createHybridRetriever({
    baseUrl: 'http://127.0.0.1:8001',
    timeoutMs: 30,
    fetchImpl: stubFetch(
      (_url, options) =>
        new Promise((_resolve, reject) => {
          options.signal.addEventListener('abort', () => {
            const error = new Error('aborted');
            error.name = 'AbortError';
            reject(error);
          });
        }),
    ),
  });

  const result = await retriever.search('pct national phase');
  assert.equal(result.available, false);
  assert.equal(result.reason, 'unreachable');
  assert.match(result.error, /timeout/);
  assert.deepEqual(result.hits, []);
});

test('circuit breaker opens after repeated failures and closes after cooldown', async () => {
  let clock = 1_000_000;
  let calls = 0;
  const retriever = createHybridRetriever({
    baseUrl: 'http://127.0.0.1:8001',
    failureThreshold: 2,
    cooldownMs: 5_000,
    now: () => clock,
    fetchImpl: stubFetch(async () => {
      calls += 1;
      throw new Error('ECONNREFUSED');
    }),
  });

  await retriever.search('a');
  await retriever.search('b');
  assert.equal(calls, 2);
  assert.equal(retriever.status().available, false);

  // Still open: no network call is attempted.
  const shortCircuited = await retriever.search('c');
  assert.equal(shortCircuited.reason, 'circuit_open');
  assert.equal(calls, 2);

  // Cooldown elapsed: the probe is attempted again.
  clock += 5_001;
  await retriever.search('d');
  assert.equal(calls, 3);
});

test('HTTP error status is treated as unavailable', async () => {
  const retriever = createHybridRetriever({
    baseUrl: 'http://127.0.0.1:8001',
    fetchImpl: stubFetch(async () => ({ ok: false, status: 503, json: async () => ({}) })),
  });

  const result = await retriever.search('alice test');
  assert.equal(result.available, false);
  assert.match(result.error, /503/);
});
