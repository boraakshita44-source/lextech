import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server/index.js';
import { MemoryWorkspaceStore } from '../server/db/workspaceStore.js';
import { extractChecklistFromLLM } from '../server/rag/engine.js';
import { MAX_QUERY_LENGTH } from '../server/validate.js';
import { createTestLogger, dispatchExpress, sendChat, signupAndGetCookie, withEnv } from './helpers.js';

const DEV_ORIGIN = 'http://localhost:5173';
const STRANGER_ORIGIN = 'https://stranger.example';

async function signedInApp(options = {}) {
  const store = new MemoryWorkspaceStore();
  const app = createApp({ store, ...options });
  const auth = await signupAndGetCookie(app, { fullName: 'Test User', email: 'tester@example.com' });
  return { store, app, cookie: auth.cookie, user: auth.user };
}

test('chat input is validated before any work is done', async () => {
  const { app, cookie } = await signedInApp();

  const missing = await dispatchExpress(app, { method: 'POST', url: '/api/chat', headers: { cookie }, body: {} });
  assert.equal(missing.status, 400);
  assert.equal(missing.data.error, 'query is required.');

  const tooLong = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie },
    body: { query: 'x'.repeat(MAX_QUERY_LENGTH + 1) },
  });
  assert.equal(tooLong.status, 400);
  assert.match(tooLong.data.error, /at most 4000 characters/);

  const badFilter = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie },
    body: { query: 'What is a trade secret?', jurisdiction: 'Mars' },
  });
  assert.equal(badFilter.status, 400);
  assert.match(badFilter.data.error, /jurisdiction must be one of/);
});

test('preferences, documents, session titles and feedback reject invalid values', async () => {
  const { app, cookie } = await signedInApp();

  const badTheme = await dispatchExpress(app, {
    method: 'PUT',
    url: '/api/preferences',
    headers: { cookie },
    body: { theme: 'neon' },
  });
  assert.equal(badTheme.status, 400);

  // A partial update changes only the key that was sent.
  const first = await dispatchExpress(app, {
    method: 'PUT',
    url: '/api/preferences',
    headers: { cookie },
    body: { language: 'de' },
  });
  assert.equal(first.data.preferences.language, 'de');
  const second = await dispatchExpress(app, {
    method: 'PUT',
    url: '/api/preferences',
    headers: { cookie },
    body: { theme: 'dark' },
  });
  assert.equal(second.data.preferences.language, 'de');
  assert.equal(second.data.preferences.theme, 'dark');

  const badDocument = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/kb/ingest',
    headers: { cookie },
    body: { title: 'Policy', category: 'Not a category', content: 'Text' },
  });
  assert.equal(badDocument.status, 400);

  const emptyTitle = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/sessions',
    headers: { cookie },
    body: { title: '   ' },
  });
  assert.equal(emptyTitle.status, 400);

  const badRating = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/feedback',
    headers: { cookie },
    body: { messageId: 'msg_1', rating: 5 },
  });
  assert.equal(badRating.status, 400);
});

test('a request body that is not valid JSON gets a clear error', async () => {
  const { app, cookie } = await signedInApp();
  const res = await dispatchExpress(app, {
    method: 'PUT',
    url: '/api/preferences',
    headers: { cookie },
    body: '{"theme": ',
  });
  assert.equal(res.status, 400);
  assert.equal(res.data.error, 'Request body must be valid JSON.');
});

test('only allowed websites may call the API with credentials', async () => {
  const { app } = await signedInApp();

  const allowed = await dispatchExpress(app, { method: 'GET', url: '/api/health', headers: { origin: DEV_ORIGIN } });
  assert.equal(allowed.status, 200);
  assert.equal(allowed.headers['access-control-allow-origin'], DEV_ORIGIN);

  const stranger = await dispatchExpress(app, { method: 'GET', url: '/api/health', headers: { origin: STRANGER_ORIGIN } });
  assert.equal(stranger.status, 403);
  assert.equal(stranger.headers['access-control-allow-origin'], undefined);

  // Same-origin requests and non-browser clients send no Origin header at all.
  const sameOrigin = await dispatchExpress(app, { method: 'GET', url: '/api/health' });
  assert.equal(sameOrigin.status, 200);

  await withEnv({ NODE_ENV: 'production' }, async () => {
    const production = createApp({ store: new MemoryWorkspaceStore() });
    const devFromProduction = await dispatchExpress(production, {
      method: 'GET',
      url: '/api/health',
      headers: { origin: DEV_ORIGIN },
    });
    assert.equal(devFromProduction.status, 403);

    // A website named in ALLOWED_ORIGINS is let in; the list is read when the server starts.
    await withEnv({ ALLOWED_ORIGINS: 'https://app.example.com' }, async () => {
      const configured = createApp({ store: new MemoryWorkspaceStore() });
      const res = await dispatchExpress(configured, {
        method: 'GET',
        url: '/api/health',
        headers: { origin: 'https://app.example.com' },
      });
      assert.equal(res.status, 200);
      const other = await dispatchExpress(configured, {
        method: 'GET',
        url: '/api/health',
        headers: { origin: STRANGER_ORIGIN },
      });
      assert.equal(other.status, 403);
    });
  });
});

test('unexpected failures are logged on the server and shown as a generic message', async () => {
  const store = new MemoryWorkspaceStore();
  store.getPreferences = async () => {
    throw new Error('password_hash column is missing');
  };
  const { errors, logger } = createTestLogger();
  const app = createApp({ store, logger });
  const { cookie } = await signupAndGetCookie(app, { fullName: 'Test User', email: 'tester@example.com' });

  const res = await dispatchExpress(app, { method: 'GET', url: '/api/preferences', headers: { cookie } });

  assert.equal(res.status, 500);
  assert.equal(res.data.error, 'Something went wrong. Please try again.');
  assert.equal(JSON.stringify(res.data).includes('password_hash'), false);
  assert.equal(errors.length, 1);
  assert.match(errors[0], /GET \/api\/preferences failed/);
  assert.match(errors[0], /password_hash column is missing/);
});

test('unknown API routes answer with a JSON 404', async () => {
  const { app } = await signedInApp();
  const res = await dispatchExpress(app, { method: 'GET', url: '/api/nothing-here' });
  assert.equal(res.status, 404);
  assert.equal(res.data.error, 'Not found.');
});

test('questions are limited per user', async () => {
  const { app, cookie } = await signedInApp({ limits: { chatPerMinute: 2 } });

  await sendChat(app, cookie, { query: 'What is a trade secret?' });
  await sendChat(app, cookie, { query: 'What is a trademark?' });
  const third = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie },
    body: { query: 'What is a patent?' },
  });

  assert.equal(third.status, 429);
  assert.match(third.data.error, /Too many questions/);
});

test('accounts listed in ADMIN_EMAILS become administrators', async () => {
  await withEnv({ ADMIN_EMAILS: 'owner@example.com, someone-else@example.com' }, async () => {
    const store = new MemoryWorkspaceStore();
    const app = createApp({ store });
    const admin = await signupAndGetCookie(app, { fullName: 'Owner', email: 'Owner@Example.com' });
    const member = await signupAndGetCookie(app, { fullName: 'Member', email: 'member@example.com' });

    assert.equal(admin.user.role, 'admin');
    assert.equal(member.user.role, 'user');

    const promoted = await store.setUserRole(member.user.id, 'admin');
    assert.equal(promoted.role, 'admin');
    await assert.rejects(store.setUserRole(member.user.id, 'superuser'), /Unknown role/);
  });
});

test('sign-in, uploads and questions are recorded in the activity log', async () => {
  const { store, app, cookie, user } = await signedInApp();

  await sendChat(app, cookie, { query: 'What is a trade secret?' });
  await dispatchExpress(app, {
    method: 'POST',
    url: '/api/kb/ingest',
    headers: { cookie },
    body: { title: 'Internal policy', content: 'Keep algorithms secret.' },
  });

  const res = await dispatchExpress(app, { method: 'GET', url: '/api/activity', headers: { cookie } });
  assert.equal(res.status, 200);
  const actions = res.data.activity.map((a) => a.action);
  assert.deepEqual(actions, ['kb.upload', 'chat.question', 'auth.signup']);

  const question = res.data.activity.find((a) => a.action === 'chat.question');
  assert.equal(question.metadata.mode, 'local-rag');
  assert.equal(question.metadata.language, 'en');
  assert.equal(typeof question.metadata.latencyMs, 'number');
  assert.ok(question.metadata.sessionId);

  assert.equal((await store.listActivity({ ownerId: user.id, action: 'chat.question' })).length, 1);
});

test('a failed activity write does not fail the request', async () => {
  const store = new MemoryWorkspaceStore();
  store.logActivity = async () => {
    throw new Error('activity_log is unavailable');
  };
  const { errors, logger } = createTestLogger();
  const app = createApp({ store, logger });
  const { cookie } = await signupAndGetCookie(app, { fullName: 'Test User', email: 'tester@example.com' });

  const answer = await sendChat(app, cookie, { query: 'What is a trade secret?' });

  assert.ok(answer.answer.length > 0);
  assert.ok(errors.some((line) => line.includes('Could not record activity "chat.question"')));
});

test('users can rate answers, change their mind, and only their own answers', async () => {
  const store = new MemoryWorkspaceStore();
  const app = createApp({ store });
  const owner = await signupAndGetCookie(app, { fullName: 'Owner', email: 'owner@example.com' });
  const other = await signupAndGetCookie(app, { fullName: 'Other', email: 'other@example.com' });

  const first = await sendChat(app, owner.cookie, { query: 'What is a trade secret?' });
  const answerId = first.assistantMessageId;
  assert.ok(answerId);

  const liked = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/feedback',
    headers: { cookie: owner.cookie },
    body: { messageId: answerId, rating: 1 },
  });
  assert.equal(liked.status, 200);
  assert.equal(liked.data.feedback.rating, 1);

  // Rating again updates the same record instead of adding a second one.
  const changed = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/feedback',
    headers: { cookie: owner.cookie },
    body: { messageId: answerId, rating: -1, comment: 'It did not answer the question.' },
  });
  assert.equal(changed.status, 200);
  assert.equal(changed.data.feedback.id, liked.data.feedback.id);
  assert.equal(changed.data.feedback.rating, -1);

  const reopened = await dispatchExpress(app, {
    method: 'GET',
    url: `/api/sessions/${encodeURIComponent(first.session.id)}`,
    headers: { cookie: owner.cookie },
  });
  const ratings = reopened.data.messages.map((m) => m.feedbackRating);
  assert.deepEqual(ratings, [null, -1]);

  const notMine = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/feedback',
    headers: { cookie: other.cookie },
    body: { messageId: answerId, rating: 1 },
  });
  assert.equal(notMine.status, 404);

  const userMessageId = reopened.data.messages[0].id;
  const onQuestion = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/feedback',
    headers: { cookie: owner.cookie },
    body: { messageId: userMessageId, rating: 1 },
  });
  assert.equal(onQuestion.status, 404);

  const activity = await dispatchExpress(app, { method: 'GET', url: '/api/activity', headers: { cookie: owner.cookie } });
  assert.equal(activity.data.activity.filter((a) => a.action === 'feedback.submit').length, 2);
});

test('a new conversation is saved only once a question has been answered', async () => {
  const { app, cookie } = await signedInApp();
  const answer = await sendChat(app, cookie, { query: 'Can I use AGPL code in a SaaS product?' });

  assert.equal(answer.session.title, 'Can I use AGPL code in a SaaS product?');

  const long = await sendChat(app, cookie, { query: 'y'.repeat(80) });
  assert.equal(long.session.title.length, 53);
  assert.ok(long.session.title.endsWith('…'));
});

test('a provider without a server key falls back to the built-in answer and says so', async () => {
  const { app, cookie } = await signedInApp();

  const result = await withEnv({ GEMINI_API_KEY: undefined, OPENAI_API_KEY: undefined }, async () => {
    const providers = await dispatchExpress(app, { method: 'GET', url: '/api/llm/providers', headers: { cookie } });
    assert.deepEqual(providers.data.providers, { local: true, gemini: false, openai: false });

    const chat = await dispatchExpress(app, {
      method: 'POST',
      url: '/api/chat',
      headers: { cookie },
      body: { query: 'What is a trade secret?', provider: 'gemini' },
    });
    return chat.data;
  });

  assert.equal(result.mode, 'local-rag');
  assert.match(result.answer, /AI answer mode \(gemini\) is not configured on this server/);
});

test('with a server key the model writes the answer; the key never enters the address or the reply', async () => {
  const store = new MemoryWorkspaceStore();
  const app = createApp({ store });
  const { cookie } = await signupAndGetCookie(app, { fullName: 'Test User', email: 'tester@example.com' });

  const realFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), headers: init.headers, body: JSON.parse(init.body) });
    return {
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: 'AGPLv3 requires offering source code to network users [1].\n\n<<<ACTION_CHECKLIST>>>\n- Review whether the library is modified\n- Offer the corresponding source\n- Get legal advice',
                },
              ],
            },
          },
        ],
      }),
    };
  };

  try {
    const result = await withEnv({ GEMINI_API_KEY: 'secret-test-key' }, async () => {
      const first = await sendChat(app, cookie, { query: 'Can I use an AGPL library in a SaaS backend?', provider: 'local' });
      return sendChat(app, cookie, { query: 'And what if we modify it?', provider: 'gemini', sessionId: first.session.id });
    });

    assert.equal(calls.length, 1);
    assert.equal(calls[0].url.includes('secret-test-key'), false);
    assert.equal(calls[0].headers['x-goog-api-key'], 'secret-test-key');
    // The earlier turn is handed to the model as context for the follow-up question.
    assert.match(calls[0].body.contents[0].parts[0].text, /Conversation so far:\nUser: Can I use an AGPL library in a SaaS backend\?/);

    assert.equal(result.mode, 'gemini-rag');
    assert.equal(result.answer, 'AGPLv3 requires offering source code to network users [1].');
    assert.deepEqual(result.checklist, [
      'Review whether the library is modified',
      'Offer the corresponding source',
      'Get legal advice',
    ]);
    assert.equal(JSON.stringify(result).includes('secret-test-key'), false);
    assert.ok(result.assistantMessageId);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('the action checklist is read from several reply layouts', () => {
  assert.deepEqual(extractChecklistFromLLM('Answer text.\n\n<<<ACTION_CHECKLIST>>>\n- One\n- Two\n'), {
    answer: 'Answer text.',
    checklist: ['One', 'Two'],
  });

  assert.deepEqual(extractChecklistFromLLM('Answer text.\n\n### Action Checklist\n1. First\n2) Second\n\nClosing remark'), {
    answer: 'Answer text.',
    checklist: ['First', 'Second'],
  });

  assert.deepEqual(extractChecklistFromLLM('Only an answer without steps.'), {
    answer: 'Only an answer without steps.',
    checklist: [],
  });

  // Steps without any answer text are not split off: the reply is shown as written.
  const stepsOnly = extractChecklistFromLLM('<<<ACTION_CHECKLIST>>>\n- One');
  assert.deepEqual(stepsOnly.checklist, []);
  assert.equal(stepsOnly.answer, '<<<ACTION_CHECKLIST>>>\n- One');
});
