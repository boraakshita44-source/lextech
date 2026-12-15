import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readMigrations, runMigrations } from '../server/db/migrate.js';
import { createPgPool } from '../server/db/client.js';

const checksum = (sql) => crypto.createHash('sha256').update(sql).digest('hex');

// A pool that answers like Postgres but only remembers what it was told.
function createFakePool() {
  const state = { applied: new Map(), queries: [], failSql: null };
  const client = {
    async query(text, params) {
      state.queries.push(text.trim().split('\n')[0]);
      if (text.startsWith('SELECT name, checksum')) {
        return { rows: [...state.applied].map(([name, value]) => ({ name, checksum: value })) };
      }
      if (text.startsWith('INSERT INTO schema_migrations')) {
        state.applied.set(params[0], params[1]);
        return { rowCount: 1 };
      }
      if (state.failSql && text.includes(state.failSql)) {
        throw new Error('syntax error at or near "TABL"');
      }
      return { rows: [], rowCount: 0 };
    },
    release() {},
  };
  return { state, pool: { connect: async () => client } };
}

const migration = (name, sql) => ({ name, sql, checksum: checksum(sql) });

test('migration files are numbered, sorted and fingerprinted', async () => {
  const migrations = await readMigrations();
  assert.deepEqual(
    migrations.map((m) => m.name),
    ['001_initial_schema.sql', '002_roles_feedback_activity.sql']
  );
  assert.ok(migrations.every((m) => /^[0-9a-f]{64}$/.test(m.checksum)));
  assert.match(migrations[1].sql, /CREATE TABLE IF NOT EXISTS activity_log/);
});

test('each migration is applied once, in order, and then left alone', async () => {
  const { state, pool } = createFakePool();
  const first = [migration('001_a.sql', 'SELECT 1;'), migration('002_b.sql', 'SELECT 2;')];

  const result = await runMigrations(pool, first);
  assert.deepEqual(result.newlyApplied, ['001_a.sql', '002_b.sql']);
  assert.deepEqual(state.queries, [
    'SELECT pg_advisory_lock($1)',
    'CREATE TABLE IF NOT EXISTS schema_migrations (',
    'SELECT name, checksum FROM schema_migrations',
    'BEGIN',
    'SELECT 1;',
    'INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)',
    'COMMIT',
    'BEGIN',
    'SELECT 2;',
    'INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)',
    'COMMIT',
    'SELECT pg_advisory_unlock($1)',
  ]);

  const again = await runMigrations(pool, first);
  assert.deepEqual(again.newlyApplied, []);
  assert.deepEqual(again.applied, ['001_a.sql', '002_b.sql']);
});

test('a third migration is added on top of the two that already ran', async () => {
  const { pool } = createFakePool();
  await runMigrations(pool, [migration('001_a.sql', 'SELECT 1;')]);
  const result = await runMigrations(pool, [
    migration('001_a.sql', 'SELECT 1;'),
    migration('002_new.sql', 'SELECT 2;'),
  ]);
  assert.deepEqual(result.newlyApplied, ['002_new.sql']);
});

test('an applied migration file must not be edited', async () => {
  const { pool } = createFakePool();
  await runMigrations(pool, [migration('001_a.sql', 'SELECT 1;')]);
  await assert.rejects(
    runMigrations(pool, [migration('001_a.sql', 'SELECT 999;')]),
    /Migration 001_a.sql was changed after it was applied/
  );
});

test('a failing migration is rolled back and not recorded', async () => {
  const { state, pool } = createFakePool();
  state.failSql = 'CREATE TABL oops';
  const broken = [migration('001_bad.sql', 'CREATE TABL oops;')];

  await assert.rejects(runMigrations(pool, broken), /Migration 001_bad.sql failed: syntax error/);

  assert.equal(state.applied.size, 0);
  assert.ok(state.queries.includes('ROLLBACK'));
  assert.ok(!state.queries.includes('INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)'));
});

// Runs only when a real Postgres is available, e.g. TEST_DATABASE_URL=postgresql://... npm test
const databaseUrl = process.env.TEST_DATABASE_URL;

test('migrations run cleanly on a real Postgres, including a second time', { skip: !databaseUrl }, async () => {
  const pool = createPgPool(databaseUrl);
  try {
    const first = await runMigrations(pool);
    assert.deepEqual(first.newlyApplied, ['001_initial_schema.sql', '002_roles_feedback_activity.sql']);

    const second = await runMigrations(pool);
    assert.deepEqual(second.newlyApplied, []);

    const { rows } = await pool.query(
      `SELECT table_name FROM information_schema.tables
       WHERE table_schema = 'public' ORDER BY table_name`
    );
    const tables = rows.map((r) => r.table_name);
    for (const expected of [
      'users',
      'preferences',
      'sessions',
      'messages',
      'user_documents',
      'tool_runs',
      'answer_feedback',
      'activity_log',
      'schema_migrations',
    ]) {
      assert.ok(tables.includes(expected), `table ${expected} is missing`);
    }

    const recorded = await pool.query('SELECT name FROM schema_migrations ORDER BY name');
    assert.deepEqual(recorded.rows.map((r) => r.name), ['001_initial_schema.sql', '002_roles_feedback_activity.sql']);
  } finally {
    await pool.end();
  }
});
