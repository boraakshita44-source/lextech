import crypto from 'node:crypto';
import { isAdminEmail } from '../config.js';
import { createPgPool } from './client.js';
import { runMigrations } from './migrate.js';

export const USER_ROLES = ['user', 'admin'];

const USER_COLUMNS =
  'id, full_name AS "fullName", email, password_hash AS "passwordHash", created_at AS "createdAt", role, last_login_at AS "lastLoginAt"';

const ACTIVITY_COLUMNS =
  'id, owner_id AS "ownerId", action, metadata, created_at AS "createdAt"';

function makeId(prefix) {
  return `${prefix}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
}

function roleForEmail(email) {
  return isAdminEmail(email) ? 'admin' : 'user';
}

function cleanTitle(title, fallback = 'New Session') {
  return String(title || fallback).trim().slice(0, 80) || fallback;
}

export class PostgresWorkspaceStore {
  constructor(pool) {
    this.pool = pool;
    this.isPostgres = true;
  }

  async init() {
    await runMigrations(this.pool);
  }

  // --- Users ---
  async findByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    const { rows } = await this.pool.query(`SELECT ${USER_COLUMNS} FROM users WHERE email = $1`, [normalized]);
    return rows[0] || null;
  }

  async findById(id) {
    const { rows } = await this.pool.query(`SELECT ${USER_COLUMNS} FROM users WHERE id = $1`, [id]);
    return rows[0] || null;
  }

  async create({ fullName, email, passwordHash }) {
    const normalized = String(email || '').trim().toLowerCase();
    const id = makeId('usr');
    try {
      const { rows } = await this.pool.query(
        `INSERT INTO users (id, full_name, email, password_hash, role)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${USER_COLUMNS}`,
        [id, String(fullName).trim(), normalized, passwordHash, roleForEmail(normalized)]
      );
      await this.pool.query(
        'INSERT INTO preferences (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING',
        [id]
      );
      return rows[0];
    } catch (err) {
      if (err.code === '23505') {
        const dup = new Error('An account with this email already exists.');
        dup.code = 'EMAIL_EXISTS';
        throw dup;
      }
      throw err;
    }
  }

  async setUserRole(id, role) {
    if (!USER_ROLES.includes(role)) throw new Error(`Unknown role: ${role}`);
    const { rows } = await this.pool.query(
      `UPDATE users SET role = $2 WHERE id = $1 RETURNING ${USER_COLUMNS}`,
      [id, role]
    );
    return rows[0] || null;
  }

  async recordLogin(id) {
    await this.pool.query('UPDATE users SET last_login_at = NOW() WHERE id = $1', [id]);
  }

  // --- Preferences ---
  async getPreferences(userId) {
    const { rows } = await this.pool.query(
      'SELECT language, jurisdiction, topic, theme FROM preferences WHERE user_id = $1',
      [userId]
    );
    return (
      rows[0] || {
        language: 'auto',
        jurisdiction: 'All',
        topic: 'All',
        theme: 'light',
      }
    );
  }

  async upsertPreferences(userId, patch) {
    const current = await this.getPreferences(userId);
    const next = {
      language: patch.language ?? current.language,
      jurisdiction: patch.jurisdiction ?? current.jurisdiction,
      topic: patch.topic ?? current.topic,
      theme: patch.theme ?? current.theme,
    };
    await this.pool.query(
      `INSERT INTO preferences (user_id, language, jurisdiction, topic, theme, updated_at)
       VALUES ($1, $2, $3, $4, $5, NOW())
       ON CONFLICT (user_id) DO UPDATE SET
         language = EXCLUDED.language,
         jurisdiction = EXCLUDED.jurisdiction,
         topic = EXCLUDED.topic,
         theme = EXCLUDED.theme,
         updated_at = NOW()`,
      [userId, next.language, next.jurisdiction, next.topic, next.theme]
    );
    return next;
  }

  // --- Private User Documents ---
  async listUserDocuments(ownerId) {
    const { rows } = await this.pool.query(
      `SELECT id, owner_id AS "ownerId", title, category, jurisdiction, tags, summary, content, created_at AS "createdAt"
       FROM user_documents
       WHERE owner_id = $1
       ORDER BY created_at DESC`,
      [ownerId]
    );
    return rows.map((r) => ({ ...r, isCustom: true }));
  }

  async createUserDocument(ownerId, { title, category, jurisdiction, tags, summary, content }) {
    const id = makeId('doc');
    const { rows } = await this.pool.query(
      `INSERT INTO user_documents (id, owner_id, title, category, jurisdiction, tags, summary, content)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7, $8)
       RETURNING id, owner_id AS "ownerId", title, category, jurisdiction, tags, summary, content, created_at AS "createdAt"`,
      [id, ownerId, title, category, jurisdiction, JSON.stringify(tags || []), summary, content]
    );
    return { ...rows[0], isCustom: true };
  }

  async deleteUserDocument(ownerId, docId) {
    const { rowCount } = await this.pool.query(
      'DELETE FROM user_documents WHERE id = $1 AND owner_id = $2',
      [docId, ownerId]
    );
    return rowCount > 0;
  }

  // --- Chat Sessions & Messages ---
  async listSessions(ownerId) {
    const { rows } = await this.pool.query(
      `SELECT id, owner_id AS "ownerId", title, created_at AS "createdAt", updated_at AS "updatedAt"
       FROM sessions
       WHERE owner_id = $1
       ORDER BY updated_at DESC
       LIMIT 40`,
      [ownerId]
    );
    return rows;
  }

  async createSession(ownerId, title = 'New Session') {
    const id = makeId('ses');
    const { rows } = await this.pool.query(
      `INSERT INTO sessions (id, owner_id, title)
       VALUES ($1, $2, $3)
       RETURNING id, owner_id AS "ownerId", title, created_at AS "createdAt", updated_at AS "updatedAt"`,
      [id, ownerId, cleanTitle(title)]
    );
    return rows[0];
  }

  async getSessionWithMessages(ownerId, sessionId) {
    const { rows: sRows } = await this.pool.query(
      `SELECT id, owner_id AS "ownerId", title, created_at AS "createdAt", updated_at AS "updatedAt"
       FROM sessions WHERE id = $1 AND owner_id = $2`,
      [sessionId, ownerId]
    );
    if (!sRows[0]) return null;

    const { rows: mRows } = await this.pool.query(
      `SELECT m.id, m.role, m.content, m.metadata, m.created_at AS "createdAt",
              f.rating AS "feedbackRating"
       FROM messages m
       LEFT JOIN answer_feedback f ON f.message_id = m.id
       WHERE m.session_id = $1 AND m.owner_id = $2
       ORDER BY m.created_at ASC`,
      [sessionId, ownerId]
    );

    return {
      session: sRows[0],
      messages: mRows.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        ...(m.metadata || {}),
        feedbackRating: m.feedbackRating ?? null,
        createdAt: m.createdAt,
      })),
    };
  }

  async renameSession(ownerId, sessionId, title) {
    const clean = cleanTitle(title, '');
    if (!clean) return null;
    const { rows } = await this.pool.query(
      `UPDATE sessions SET title = $2, updated_at = NOW()
       WHERE id = $1 AND owner_id = $3
       RETURNING id, owner_id AS "ownerId", title, created_at AS "createdAt", updated_at AS "updatedAt"`,
      [sessionId, clean, ownerId]
    );
    return rows[0] || null;
  }

  async deleteSession(ownerId, sessionId) {
    const { rowCount } = await this.pool.query(
      'DELETE FROM sessions WHERE id = $1 AND owner_id = $2',
      [sessionId, ownerId]
    );
    return rowCount > 0;
  }

  async appendMessage(ownerId, sessionId, { role, content, metadata = {} }) {
    const id = makeId('msg');
    await this.pool.query(
      `INSERT INTO messages (id, session_id, owner_id, role, content, metadata)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
      [id, sessionId, ownerId, role, content, JSON.stringify(metadata || {})]
    );
    await this.pool.query(
      'UPDATE sessions SET updated_at = NOW() WHERE id = $1 AND owner_id = $2',
      [sessionId, ownerId]
    );
    return id;
  }

  // --- Answer Feedback ---
  /**
   * Rates an assistant message owned by the same user. Returns null when the message
   * does not exist, belongs to someone else or was not written by the assistant.
   */
  async saveAnswerFeedback(ownerId, { messageId, rating, comment = '' }) {
    const { rows } = await this.pool.query(
      `INSERT INTO answer_feedback (id, message_id, owner_id, rating, comment, updated_at)
       SELECT $1, m.id, m.owner_id, $3, $4, NOW()
       FROM messages m
       JOIN sessions s ON s.id = m.session_id AND s.owner_id = m.owner_id
       WHERE m.id = $2 AND m.owner_id = $1 AND m.role = 'assistant'
       ON CONFLICT (message_id) DO UPDATE SET
         rating = EXCLUDED.rating,
         comment = EXCLUDED.comment,
         updated_at = NOW()
       RETURNING id, message_id AS "messageId", rating, comment, updated_at AS "updatedAt"`,
      [makeId('fb'), messageId, rating, comment]
    );
    return rows[0] || null;
  }

  // --- Activity Log ---
  async logActivity(ownerId, action, metadata = {}) {
    const { rows } = await this.pool.query(
      `INSERT INTO activity_log (id, owner_id, action, metadata)
       VALUES ($1, $2, $3, $4::jsonb)
       RETURNING ${ACTIVITY_COLUMNS}`,
      [makeId('act'), ownerId, action, JSON.stringify(metadata || {})]
    );
    return rows[0];
  }

  async listActivity({ ownerId = null, action = null, limit = 50 } = {}) {
    const conditions = [];
    const params = [];
    if (ownerId) {
      params.push(ownerId);
      conditions.push(`owner_id = $${params.length}`);
    }
    if (action) {
      params.push(action);
      conditions.push(`action = $${params.length}`);
    }
    params.push(Math.min(200, Math.max(1, Number(limit) || 50)));
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const { rows } = await this.pool.query(
      `SELECT ${ACTIVITY_COLUMNS} FROM activity_log ${where}
       ORDER BY created_at DESC
       LIMIT $${params.length}`,
      params
    );
    return rows;
  }

  // --- Tool Runs ---
  async createToolRun(ownerId, { toolType, inputPayload, outputPayload }) {
    const id = makeId('run');
    const { rows } = await this.pool.query(
      `INSERT INTO tool_runs (id, owner_id, tool_type, input_payload, output_payload)
       VALUES ($1, $2, $3, $4::jsonb, $5::jsonb)
       RETURNING id, owner_id AS "ownerId", tool_type AS "toolType", input_payload AS "inputPayload", output_payload AS "outputPayload", created_at AS "createdAt"`,
      [id, ownerId, toolType, JSON.stringify(inputPayload || {}), JSON.stringify(outputPayload || {})]
    );
    return rows[0];
  }

  async listToolRuns(ownerId) {
    const { rows } = await this.pool.query(
      `SELECT id, owner_id AS "ownerId", tool_type AS "toolType", input_payload AS "inputPayload", output_payload AS "outputPayload", created_at AS "createdAt"
       FROM tool_runs
       WHERE owner_id = $1
       ORDER BY created_at DESC
       LIMIT 20`,
      [ownerId]
    );
    return rows;
  }
}

/**
 * Pure in-memory store used strictly for automated tests or local dev when DATABASE_URL is unset.
 */
export class MemoryWorkspaceStore {
  constructor() {
    this.isPostgres = false;
    this.users = [];
    this.preferences = new Map();
    this.documents = [];
    this.sessions = [];
    this.messages = [];
    this.toolRuns = [];
    this.feedback = new Map();
    this.activity = [];
  }

  async init() {}

  // --- Users ---
  async findByEmail(email) {
    const normalized = String(email || '').trim().toLowerCase();
    return this.users.find((u) => u.email === normalized) || null;
  }

  async findById(id) {
    return this.users.find((u) => u.id === id) || null;
  }

  async create({ fullName, email, passwordHash }) {
    const normalized = String(email || '').trim().toLowerCase();
    if (await this.findByEmail(normalized)) {
      const err = new Error('An account with this email already exists.');
      err.code = 'EMAIL_EXISTS';
      throw err;
    }
    const user = {
      id: makeId('usr'),
      fullName: String(fullName).trim(),
      email: normalized,
      passwordHash,
      createdAt: new Date().toISOString(),
      role: roleForEmail(normalized),
      lastLoginAt: null,
    };
    this.users.push(user);
    return user;
  }

  async setUserRole(id, role) {
    if (!USER_ROLES.includes(role)) throw new Error(`Unknown role: ${role}`);
    const user = this.users.find((u) => u.id === id);
    if (!user) return null;
    user.role = role;
    return user;
  }

  async recordLogin(id) {
    const user = this.users.find((u) => u.id === id);
    if (user) user.lastLoginAt = new Date().toISOString();
  }

  // --- Preferences ---
  async getPreferences(userId) {
    return (
      this.preferences.get(userId) || {
        language: 'auto',
        jurisdiction: 'All',
        topic: 'All',
        theme: 'light',
      }
    );
  }

  async upsertPreferences(userId, patch) {
    const current = await this.getPreferences(userId);
    const next = {
      language: patch.language ?? current.language,
      jurisdiction: patch.jurisdiction ?? current.jurisdiction,
      topic: patch.topic ?? current.topic,
      theme: patch.theme ?? current.theme,
    };
    this.preferences.set(userId, next);
    return next;
  }

  // --- Private User Documents ---
  async listUserDocuments(ownerId) {
    return this.documents
      .filter((d) => d.ownerId === ownerId)
      .map((d) => ({ ...d, isCustom: true }));
  }

  async createUserDocument(ownerId, { title, category, jurisdiction, tags, summary, content }) {
    const doc = {
      id: makeId('doc'),
      ownerId,
      title,
      category,
      jurisdiction,
      tags: tags || [],
      summary,
      content,
      createdAt: new Date().toISOString(),
      isCustom: true,
    };
    this.documents.unshift(doc);
    return doc;
  }

  async deleteUserDocument(ownerId, docId) {
    const idx = this.documents.findIndex((d) => d.id === docId && d.ownerId === ownerId);
    if (idx === -1) return false;
    this.documents.splice(idx, 1);
    return true;
  }

  // --- Chat Sessions & Messages ---
  async listSessions(ownerId) {
    return this.sessions
      .filter((s) => s.ownerId === ownerId)
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  }

  async createSession(ownerId, title = 'New Session') {
    const now = new Date().toISOString();
    const ses = {
      id: makeId('ses'),
      ownerId,
      title: cleanTitle(title),
      createdAt: now,
      updatedAt: now,
    };
    this.sessions.unshift(ses);
    return ses;
  }

  async getSessionWithMessages(ownerId, sessionId) {
    const ses = this.sessions.find((s) => s.id === sessionId && s.ownerId === ownerId);
    if (!ses) return null;
    const msgs = this.messages
      .filter((m) => m.sessionId === sessionId && m.ownerId === ownerId)
      .map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        ...(m.metadata || {}),
        feedbackRating: this.feedback.get(m.id)?.rating ?? null,
        createdAt: m.createdAt,
      }));
    return { session: ses, messages: msgs };
  }

  async renameSession(ownerId, sessionId, title) {
    const clean = cleanTitle(title, '');
    if (!clean) return null;
    const ses = this.sessions.find((s) => s.id === sessionId && s.ownerId === ownerId);
    if (!ses) return null;
    ses.title = clean;
    ses.updatedAt = new Date().toISOString();
    return ses;
  }

  async deleteSession(ownerId, sessionId) {
    const idx = this.sessions.findIndex((s) => s.id === sessionId && s.ownerId === ownerId);
    if (idx === -1) return false;
    this.sessions.splice(idx, 1);
    this.messages = this.messages.filter((m) => m.sessionId !== sessionId);
    return true;
  }

  async appendMessage(ownerId, sessionId, { role, content, metadata = {} }) {
    const id = makeId('msg');
    const now = new Date().toISOString();
    this.messages.push({
      id,
      sessionId,
      ownerId,
      role,
      content,
      metadata,
      createdAt: now,
    });
    const ses = this.sessions.find((s) => s.id === sessionId && s.ownerId === ownerId);
    if (ses) ses.updatedAt = now;
    return id;
  }

  // --- Answer Feedback ---
  async saveAnswerFeedback(ownerId, { messageId, rating, comment = '' }) {
    const message = this.messages.find(
      (m) => m.id === messageId && m.ownerId === ownerId && m.role === 'assistant'
    );
    if (!message) return null;
    const previous = this.feedback.get(messageId);
    const entry = {
      id: previous?.id || makeId('fb'),
      messageId,
      ownerId,
      rating,
      comment,
      createdAt: previous?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.feedback.set(messageId, entry);
    return entry;
  }

  // --- Activity Log ---
  async logActivity(ownerId, action, metadata = {}) {
    const entry = {
      id: makeId('act'),
      ownerId,
      action,
      metadata: metadata || {},
      createdAt: new Date().toISOString(),
    };
    this.activity.unshift(entry);
    return entry;
  }

  async listActivity({ ownerId = null, action = null, limit = 50 } = {}) {
    const size = Math.min(200, Math.max(1, Number(limit) || 50));
    return this.activity
      .filter((a) => (!ownerId || a.ownerId === ownerId) && (!action || a.action === action))
      .slice(0, size);
  }

  // --- Tool Runs ---
  async createToolRun(ownerId, { toolType, inputPayload, outputPayload }) {
    const run = {
      id: makeId('run'),
      ownerId,
      toolType,
      inputPayload,
      outputPayload,
      createdAt: new Date().toISOString(),
    };
    this.toolRuns.unshift(run);
    return run;
  }

  async listToolRuns(ownerId) {
    return this.toolRuns.filter((r) => r.ownerId === ownerId).slice(0, 20);
  }
}

export function createWorkspaceStore() {
  if (process.env.DATABASE_URL && process.env.DATABASE_URL.trim()) {
    const pool = createPgPool(process.env.DATABASE_URL.trim());
    return new PostgresWorkspaceStore(pool);
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('DATABASE_URL must be configured in production for Postgres persistence.');
  }
  console.warn('[LexTech AI] DATABASE_URL not set; using ephemeral in-memory store for local development.');
  return new MemoryWorkspaceStore();
}
