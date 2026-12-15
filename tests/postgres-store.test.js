import test from 'node:test';
import assert from 'node:assert/strict';
import '../server/config.js';
import { createPgPool } from '../server/db/client.js';
import { runMigrations } from '../server/db/migrate.js';
import { PostgresWorkspaceStore } from '../server/db/workspaceStore.js';

// Runs only when a real Postgres is available, e.g. TEST_DATABASE_URL=postgresql://... npm test
// Everything it creates belongs to one test account, which is deleted at the end.
const databaseUrl = process.env.TEST_DATABASE_URL;

test('the Postgres store handles roles, feedback and activity', { skip: !databaseUrl }, async () => {
  const pool = createPgPool(databaseUrl);
  const store = new PostgresWorkspaceStore(pool);
  await store.init();

  const email = `phase1-check-${Date.now()}@example.com`;
  let user;
  try {
    user = await store.create({ fullName: 'Phase 1 Check', email, passwordHash: 'not-a-real-hash' });
    assert.equal(user.role, 'user');
    assert.equal(user.passwordHash, 'not-a-real-hash');
    await assert.rejects(store.create({ fullName: 'Duplicate', email, passwordHash: 'x' }), /already exists/);

    // Roles and login time
    assert.equal((await store.setUserRole(user.id, 'admin')).role, 'admin');
    await store.recordLogin(user.id);
    const reloaded = await store.findById(user.id);
    assert.equal(reloaded.role, 'admin');
    assert.ok(reloaded.lastLoginAt instanceof Date);

    // A conversation with two messages
    const session = await store.createSession(user.id, 'Database check');
    const questionId = await store.appendMessage(user.id, session.id, { role: 'user', content: 'Question?' });
    const answerId = await store.appendMessage(user.id, session.id, { role: 'assistant', content: 'Answer.' });

    // Feedback: rating again replaces the first rating; questions cannot be rated.
    const first = await store.saveAnswerFeedback(user.id, { messageId: answerId, rating: 1 });
    assert.equal(first.rating, 1);
    const second = await store.saveAnswerFeedback(user.id, { messageId: answerId, rating: -1, comment: 'Wrong' });
    assert.equal(second.id, first.id);
    assert.equal(second.rating, -1);
    assert.equal(await store.saveAnswerFeedback(user.id, { messageId: questionId, rating: 1 }), null);

    const withMessages = await store.getSessionWithMessages(user.id, session.id);
    assert.equal(withMessages.messages.length, 2);
    assert.deepEqual(withMessages.messages.map((m) => m.feedbackRating), [null, -1]);

    // Activity
    await store.logActivity(user.id, 'chat.question', { mode: 'local-rag', latencyMs: 12 });
    await store.logActivity(user.id, 'auth.login');
    const mine = await store.listActivity({ ownerId: user.id });
    assert.deepEqual(mine.map((a) => a.action), ['auth.login', 'chat.question']);
    assert.deepEqual(mine[1].metadata, { mode: 'local-rag', latencyMs: 12 });
    assert.deepEqual(
      (await store.listActivity({ ownerId: user.id, action: 'chat.question' })).map((a) => a.action),
      ['chat.question']
    );
    assert.equal((await store.listActivity({ ownerId: user.id, limit: 1 })).length, 1);

    // Deleting the account removes everything that belonged to it.
    await pool.query('DELETE FROM users WHERE id = $1', [user.id]);
    const leftover = await pool.query(
      `SELECT (SELECT COUNT(*) FROM messages WHERE owner_id = $1)
          + (SELECT COUNT(*) FROM answer_feedback WHERE owner_id = $1)
          + (SELECT COUNT(*) FROM activity_log WHERE owner_id = $1)
          + (SELECT COUNT(*) FROM sessions WHERE owner_id = $1)
          + (SELECT COUNT(*) FROM preferences WHERE user_id = $1) AS total`,
      [user.id]
    );
    assert.equal(Number(leftover.rows[0].total), 0);
    user = null;
  } finally {
    if (user) await pool.query('DELETE FROM users WHERE id = $1', [user.id]);
    await pool.end();
  }
});
