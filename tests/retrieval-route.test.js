import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

import { createApp } from '../server/index.js';
import { MemoryWorkspaceStore } from '../server/db/workspaceStore.js';
import { dispatchExpress, signupAndGetCookie, withEnv } from './helpers.js';

const HIT = {
  id: 'c-1',
  source: 'kb-sw-patent-us-alice',
  title: 'US Software Patentability',
  page: 1,
  score: 0.032,
  bm25: 9.1,
  cosine: 0.62,
  evidence: 'Under 35 U.S.C. 101 and Alice, a claim needs a specific technical improvement.',
};

async function signedInApp() {
  const app = createApp({ store: new MemoryWorkspaceStore() });
  const auth = await signupAndGetCookie(app, { fullName: 'Retrieval User', email: 'retrieval@example.com' });
  return { app, cookie: auth.cookie };
}

function startStubSidecar(payload) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
      });
      req.on('end', () => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(typeof payload === 'function' ? payload(JSON.parse(body || '{}')) : payload));
      });
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

test('retrieval endpoints require authentication', async () => {
  const app = createApp({ store: new MemoryWorkspaceStore() });
  const res = await dispatchExpress(app, { method: 'POST', url: '/api/retrieval/search', body: { query: 'alice' } });
  assert.equal(res.status, 401);
});

test('without a sidecar the endpoint fails honestly instead of guessing', async () => {
  const { app, cookie } = await signedInApp();

  await withEnv({ HYBRID_RAG_URL: undefined }, async () => {
    const res = await dispatchExpress(app, {
      method: 'POST',
      url: '/api/retrieval/search',
      headers: { cookie },
      body: { query: 'can we patent software' },
    });
    assert.equal(res.status, 503);
    assert.equal(res.data.available, false);
    assert.equal(res.data.fallback, 'in-process-bm25');
    assert.deepEqual(res.data.hits, []);
  });

  const status = await dispatchExpress(app, { method: 'GET', url: '/api/retrieval/status', headers: { cookie } });
  assert.equal(status.status, 200);
  assert.equal(status.data.retrieval.configured, false);
});

test('empty and oversized queries are rejected before any network call', async () => {
  const { app, cookie } = await signedInApp();

  const empty = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/retrieval/search',
    headers: { cookie },
    body: { query: '   ' },
  });
  assert.equal(empty.status, 400);
  assert.match(empty.data.error, /query is required/);

  const huge = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/retrieval/search',
    headers: { cookie },
    body: { query: 'x'.repeat(2001) },
  });
  assert.equal(huge.status, 400);
});

test('a running sidecar is proxied with citations renumbered and gated', async () => {
  const { server, port } = await startStubSidecar((body) => ({
    query: body.query,
    mode: body.mode,
    answerable: !body.query.includes('pizza'),
    reason: body.query.includes('pizza') ? 'no_relevant_passage' : null,
    counts: { lexical: 1, semantic: 4 },
    hits: [HIT],
  }));

  try {
    await withEnv({ HYBRID_RAG_URL: `http://127.0.0.1:${port}` }, async () => {
      const { app, cookie } = await signedInApp();

      const grounded = await dispatchExpress(app, {
        method: 'POST',
        url: '/api/retrieval/search',
        headers: { cookie },
        body: { query: 'can we patent software under alice', topK: 3 },
      });
      assert.equal(grounded.status, 200);
      assert.equal(grounded.data.answerable, true);
      assert.equal(grounded.data.hits.length, 1);
      assert.equal(grounded.data.hits[0].n, 1);
      assert.equal(grounded.data.hits[0].source, 'kb-sw-patent-us-alice');

      // The gate is applied on the Node side too, not only in the sidecar.
      const rejected = await dispatchExpress(app, {
        method: 'POST',
        url: '/api/retrieval/search',
        headers: { cookie },
        body: { query: 'best pizza recipe in Naples' },
      });
      assert.equal(rejected.status, 200);
      assert.equal(rejected.data.answerable, false);
      assert.deepEqual(rejected.data.hits, []);

      const health = await dispatchExpress(app, { method: 'GET', url: '/api/health' });
      assert.equal(health.status, 200);
      assert.equal(health.data.hybridRetrieval.configured, true);
      assert.equal(health.data.hybridRetrieval.available, true);
    });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
