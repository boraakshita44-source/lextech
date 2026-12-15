import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import '../config.js';
import { createPgPool } from './client.js';

const MIGRATIONS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'migrations');
// Arbitrary id so that several app instances take turns instead of migrating at once.
const MIGRATION_LOCK_ID = 7316002;

export async function readMigrations(dir = MIGRATIONS_DIR) {
  return fs
    .readdirSync(dir)
    .filter((file) => /^\d{3}_.+\.sql$/.test(file))
    .sort()
    .map((file) => {
      const sql = fs.readFileSync(path.join(dir, file), 'utf8');
      return { name: file, checksum: crypto.createHash('sha256').update(sql).digest('hex'), sql };
    });
}

/**
 * Applies every migration that has not been recorded in schema_migrations yet, in file-name order.
 * Each migration runs in its own transaction and is recorded in the same transaction.
 */
export async function runMigrations(pool, migrations = null) {
  const pending = migrations || (await readMigrations());
  const client = await pool.connect();
  try {
    await client.query('SELECT pg_advisory_lock($1)', [MIGRATION_LOCK_ID]);
    await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
      name TEXT PRIMARY KEY,
      checksum TEXT NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`);

    const { rows } = await client.query('SELECT name, checksum FROM schema_migrations');
    const applied = new Map(rows.map((r) => [r.name, r.checksum]));
    const newlyApplied = [];

    for (const migration of pending) {
      const recorded = applied.get(migration.name);
      if (recorded) {
        // An applied file must never change: add a new migration instead.
        if (recorded !== migration.checksum) {
          throw new Error(`Migration ${migration.name} was changed after it was applied.`);
        }
        continue;
      }

      await client.query('BEGIN');
      try {
        await client.query(migration.sql);
        await client.query('INSERT INTO schema_migrations (name, checksum) VALUES ($1, $2)', [
          migration.name,
          migration.checksum,
        ]);
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw new Error(`Migration ${migration.name} failed: ${err.message}`, { cause: err });
      }
      newlyApplied.push(migration.name);
    }

    return { applied: [...applied.keys(), ...newlyApplied], newlyApplied };
  } finally {
    await client
      .query('SELECT pg_advisory_unlock($1)', [MIGRATION_LOCK_ID])
      .catch((err) => console.warn('[LexTech AI] Could not release the migration lock:', err.message));
    client.release();
  }
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isDirectRun) {
  const pool = createPgPool();
  runMigrations(pool)
    .then(({ newlyApplied }) => {
      console.log(newlyApplied.length ? `Applied: ${newlyApplied.join(', ')}` : 'Database is already up to date.');
    })
    .catch((err) => {
      console.error('Migration failed:', err.message);
      process.exitCode = 1;
    })
    .finally(() => pool.end());
}
