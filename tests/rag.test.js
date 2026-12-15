import test from 'node:test';
import assert from 'node:assert/strict';
import { detectLanguage, expandMultilingualQuery } from '../server/rag/multilingual.js';
import { ALL_BUILTIN_DOCUMENTS, MultilingualRAGEngine, chunkText, verifyAnswerCitations } from '../server/rag/engine.js';
import { sourcesForDoc } from '../server/data/sources.js';
import { createApp } from '../server/index.js';
import { MemoryWorkspaceStore } from '../server/db/workspaceStore.js';
import { dispatchExpress, signupAndGetCookie } from './helpers.js';

test('detectLanguage identifies 8 supported languages accurately', () => {
  assert.equal(detectLanguage('Can we patent a software algorithm under Alice?'), 'en');
  assert.equal(detectLanguage('¿Cómo puedo proteger un algoritmo con patente de software?'), 'es');
  assert.equal(detectLanguage('Quel est le risque d’utiliser AGPLv3 dans un logiciel SaaS ?'), 'fr');
  assert.equal(detectLanguage('Wann ist Software beim EPA für ein Patent geeignet?'), 'de');
  assert.equal(detectLanguage('भारत में सॉफ्टवेयर पेटेंट धारा 3(k) के नियम क्या हैं?'), 'hi');
  assert.equal(detectLanguage('SaaSでAGPLv3ライブラリを使う場合のリスクは？'), 'ja');
  assert.equal(detectLanguage('在SaaS后端中使用开源AGPLv3需要公开源代码吗？'), 'zh');
  assert.equal(detectLanguage('Qual a diferença entre patente e segredo comercial para código?'), 'pt');
});

test('every built-in knowledge document resolves to an https primary source', () => {
  assert.ok(ALL_BUILTIN_DOCUMENTS.length >= 20, 'knowledge base should be substantially expanded');
  for (const doc of ALL_BUILTIN_DOCUMENTS) {
    const sources = sourcesForDoc(doc);
    assert.ok(sources.length > 0, `${doc.id} has no source record`);
    for (const source of sources) {
      assert.match(source.url, /^https:\/\//, `${doc.id} source must be https`);
    }
  }
});

test('retrieval refuses unrelated questions instead of fabricating an answer', async () => {
  const engine = new MultilingualRAGEngine();
  const res = await engine.generateAnswer({ query: 'best pizza recipe in Naples', language: 'en' });
  assert.equal(res.citations.length, 0);
  assert.equal(res.confidence, 'none');
  assert.equal(res.grounded, true);
  assert.ok(res.answer.length > 0);
});

test('grounded answers cite retrieved passages and publish their source URLs', async () => {
  const engine = new MultilingualRAGEngine();
  const res = await engine.generateAnswer({
    query: 'Can we patent a software algorithm under Alice?',
    language: 'en',
  });
  assert.ok(res.citations.length > 0);
  assert.equal(res.citations[0].docId, 'kb-sw-patent-us-alice');
  assert.ok(res.citations[0].sources.some((s) => /^https:\/\//.test(s.url)));
  assert.match(res.answer, /\[1\]/);
  assert.ok(res.answer.includes('https://'));
  assert.equal(res.grounded, true);
  assert.ok(['high', 'medium'].includes(res.confidence));
});

test('verifyAnswerCitations rejects fabricated source numbers', () => {
  assert.equal(verifyAnswerCitations('Grounded in [1] and [2].', 2).grounded, true);
  const bad = verifyAnswerCitations('See [1] and [7].', 2);
  assert.equal(bad.grounded, false);
  assert.deepEqual(bad.invalid, [7]);
  assert.equal(verifyAnswerCitations('No citations here.', 3).grounded, false);
});

test('chunkText splits long documents with overlap', () => {
  const longText = Array.from({ length: 12 }, (_, i) => `Paragraph ${i + 1}: ` + 'software patent '.repeat(10)).join('\n\n');
  const chunks = chunkText(longText, 400, 80);
  assert.ok(chunks.length >= 3);
  assert.ok(chunks.every((c) => c.length <= 460));
});

test('cross-lingual RAG retrieves relevant IP docs for Japanese, Hindi, and Spanish queries', async () => {
  const engine = new MultilingualRAGEngine();

  const jaResp = await engine.generateAnswer({
    query: 'SaaSバックエンドでAGPLv3を使うとソース開示が必要ですか？',
    language: 'auto',
  });
  assert.equal(jaResp.detectedLanguage, 'ja');
  assert.equal(jaResp.targetLanguage, 'ja');
  assert.ok(jaResp.citations.length > 0);
  assert.equal(jaResp.citations[0].category, 'Open Source');

  const hiResp = await engine.generateAnswer({
    query: 'सॉफ्टवेयर पेटेंट धारा 3(k) के बारे में बताएं',
    language: 'auto',
  });
  assert.equal(hiResp.detectedLanguage, 'hi');
  assert.ok(hiResp.citations.some((c) => c.docId.includes('epo-india')));

  const esResp = await engine.generateAnswer({
    query: '¿El código generado por IA tiene derechos de autor?',
    language: 'auto',
  });
  assert.equal(esResp.detectedLanguage, 'es');
  assert.ok(esResp.citations.some((c) => c.category === 'Copyright & AI'));
});

test('expandMultilingualQuery expands non-English terms into canonical IP tokens', () => {
  const exp = expandMultilingualQuery('商业秘密和保密协议怎么保护算法');
  assert.ok(exp.expandedQuery.includes('trade secret'));
  assert.ok(exp.matchedConcepts.length >= 1);
});

test('Authenticated workspace API handles documents, sessions, preferences, and assessments', async () => {
  const store = new MemoryWorkspaceStore();
  const app = createApp({ store });

  const healthRes = await dispatchExpress(app, { method: 'GET', url: '/api/health' });
  assert.equal(healthRes.status, 200);
  assert.equal(healthRes.data.ok, true);
  assert.ok(healthRes.data.documents >= 20);
  assert.ok(healthRes.data.chunks >= 50);

  // Unauthenticated workspace access is rejected
  const unauthKb = await dispatchExpress(app, { method: 'GET', url: '/api/kb' });
  assert.equal(unauthKb.status, 401);

  const { cookie } = await signupAndGetCookie(app, {
    fullName: 'Aarav Mehta',
    email: 'aarav@lextech.dev',
  });

  // Ingest private custom document
  const ingestRes = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/kb/ingest',
    headers: { cookie },
    body: {
      title: 'Acme Quantum Compiler IP Policy',
      category: 'Custom Policy',
      jurisdiction: 'US',
      tags: ['quantum-compiler', 'acme-policy'],
      content:
        'All Acme Quantum Compiler LLVM passes must remain proprietary trade secrets and never use AGPLv3 crates.',
    },
  });
  assert.equal(ingestRes.status, 201);
  assert.equal(ingestRes.data.totalDocuments, healthRes.data.documents + 1);
  const customId = ingestRes.data.document.id;

  // Query custom document via /api/chat (auto-creates session)
  const chatRes = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie },
    body: {
      query: 'What is the Acme Quantum Compiler policy on LLVM passes?',
      language: 'en',
    },
  });
  assert.equal(chatRes.status, 200);
  assert.ok(chatRes.data.citations.some((c) => c.docId === customId));
  assert.ok(chatRes.data.session?.id);

  // Sessions list, rename, and readback
  const sessionsRes = await dispatchExpress(app, {
    method: 'GET',
    url: '/api/sessions',
    headers: { cookie },
  });
  assert.equal(sessionsRes.status, 200);
  assert.equal(sessionsRes.data.sessions.length, 1);

  const renameRes = await dispatchExpress(app, {
    method: 'PATCH',
    url: `/api/sessions/${encodeURIComponent(chatRes.data.session.id)}`,
    headers: { cookie },
    body: { title: 'LLVM Policy Review' },
  });
  assert.equal(renameRes.status, 200);
  assert.equal(renameRes.data.session.title, 'LLVM Policy Review');

  const sessionDetail = await dispatchExpress(app, {
    method: 'GET',
    url: `/api/sessions/${encodeURIComponent(chatRes.data.session.id)}`,
    headers: { cookie },
  });
  assert.equal(sessionDetail.status, 200);
  assert.equal(sessionDetail.data.messages.length, 2);

  // Preferences persistence
  const putPref = await dispatchExpress(app, {
    method: 'PUT',
    url: '/api/preferences',
    headers: { cookie },
    body: { language: 'ja', jurisdiction: 'EU', topic: 'Patents', theme: 'dark' },
  });
  assert.equal(putPref.status, 200);
  assert.equal(putPref.data.preferences.theme, 'dark');

  // Assess OSS License & Protection Strategy + History
  const ossRes = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/assess/license',
    headers: { cookie },
    body: {
      licenses: ['Apache-2.0', 'AGPL-3.0'],
      distributionModel: 'saas',
      language: 'en',
    },
  });
  assert.equal(ossRes.status, 200);
  assert.ok(ossRes.data.riskFlags.some((f) => f.license === 'AGPLv3' && f.level === 'high'));

  const protRes = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/assess/protection',
    headers: { cookie },
    body: {
      visibility: 'backend',
      innovationType: 'algorithm',
      jurisdiction: 'US',
      language: 'en',
    },
  });
  assert.equal(protRes.status, 200);
  assert.ok(protRes.data.recommendations.length >= 1);

  const histRes = await dispatchExpress(app, {
    method: 'GET',
    url: '/api/assess/history',
    headers: { cookie },
  });
  assert.equal(histRes.status, 200);
  assert.equal(histRes.data.runs.length, 2);

  // Delete custom document
  const delRes = await dispatchExpress(app, {
    method: 'DELETE',
    url: `/api/kb/${encodeURIComponent(customId)}`,
    headers: { cookie },
  });
  assert.equal(delRes.status, 200);
});

test('Auth endpoints handle signup, cookie session /me, logout, and login cleanly', async () => {
  const store = new MemoryWorkspaceStore();
  const app = createApp({ store });

  const unauth = await dispatchExpress(app, { method: 'GET', url: '/api/auth/me' });
  assert.equal(unauth.status, 401);

  const signupRes = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/auth/signup',
    body: {
      fullName: 'Priya Sharma',
      email: 'priya@lextech.dev',
      password: 'StrongPassword123!',
    },
  });
  assert.equal(signupRes.status, 201);
  assert.equal(signupRes.data.user.email, 'priya@lextech.dev');
  assert.equal(signupRes.data.user.passwordHash, undefined);

  const setCookie = signupRes.headers['set-cookie'];
  assert.ok(setCookie && setCookie.length > 0);
  const firstCookie = Array.isArray(setCookie) ? setCookie[0] : String(setCookie);
  const cookiePair = firstCookie.split(';')[0];

  const meRes = await dispatchExpress(app, {
    method: 'GET',
    url: '/api/auth/me',
    headers: { cookie: cookiePair },
  });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.data.user.fullName, 'Priya Sharma');

  const dupRes = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/auth/signup',
    body: {
      fullName: 'Priya Sharma',
      email: 'priya@lextech.dev',
      password: 'StrongPassword123!',
    },
  });
  assert.equal(dupRes.status, 409);

  const badLogin = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/auth/login',
    body: {
      email: 'priya@lextech.dev',
      password: 'WrongPassword123',
    },
  });
  assert.equal(badLogin.status, 401);

  const goodLogin = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/auth/login',
    body: {
      email: 'priya@lextech.dev',
      password: 'StrongPassword123!',
    },
  });
  assert.equal(goodLogin.status, 200);
  assert.ok(goodLogin.headers['set-cookie']);

  const logoutRes = await dispatchExpress(app, { method: 'POST', url: '/api/auth/logout' });
  assert.equal(logoutRes.status, 200);
  assert.equal(logoutRes.data.ok, true);
});

test('Private workspace isolates custom documents and chat sessions across users', async () => {
  const store = new MemoryWorkspaceStore();
  const app = createApp({ store });
  const health = await dispatchExpress(app, { method: 'GET', url: '/api/health' });

  const userA = await signupAndGetCookie(app, {
    fullName: 'User Alpha',
    email: 'alpha@example.com',
  });
  const userB = await signupAndGetCookie(app, {
    fullName: 'User Beta',
    email: 'beta@example.com',
  });

  // User A ingests a confidential document
  const ingestA = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/kb/ingest',
    headers: { cookie: userA.cookie },
    body: {
      title: 'Project Nebula Secret Spec',
      category: 'Trade Secrets',
      jurisdiction: 'US',
      tags: ['nebula-secret'],
      content: 'Project Nebula uses secret-nebula-token-999 internally.',
    },
  });
  assert.equal(ingestA.status, 201);
  const docAId = ingestA.data.document.id;

  // User A creates a chat session
  const chatA = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie: userA.cookie },
    body: { query: 'What is secret-nebula-token-999 in Project Nebula?' },
  });
  assert.equal(chatA.status, 200);
  assert.ok(chatA.data.citations.some((c) => c.docId === docAId));
  const sessionAId = chatA.data.session.id;

  // User B only sees the 9 shared base docs
  const kbB = await dispatchExpress(app, {
    method: 'GET',
    url: '/api/kb',
    headers: { cookie: userB.cookie },
  });
  assert.equal(kbB.status, 200);
  assert.equal(kbB.data.totalDocuments, health.data.documents);
  assert.equal(kbB.data.userDocuments, 0);

  // User B querying for User A's secret gets zero citations to docAId
  const chatB = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie: userB.cookie },
    body: { query: 'secret-nebula-token-999' },
  });
  assert.equal(chatB.status, 200);
  assert.ok(!chatB.data.citations.some((c) => c.docId === docAId));

  // User B cannot delete User A's doc or open/delete User A's session
  const delByB = await dispatchExpress(app, {
    method: 'DELETE',
    url: `/api/kb/${encodeURIComponent(docAId)}`,
    headers: { cookie: userB.cookie },
  });
  assert.equal(delByB.status, 404);

  const openSessionByB = await dispatchExpress(app, {
    method: 'GET',
    url: `/api/sessions/${encodeURIComponent(sessionAId)}`,
    headers: { cookie: userB.cookie },
  });
  assert.equal(openSessionByB.status, 404);
});
