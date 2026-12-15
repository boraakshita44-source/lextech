import './config.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cookieParser from 'cookie-parser';
import { MultilingualRAGEngine } from './rag/engine.js';
import { SUPPORTED_LANGUAGES } from './rag/multilingual.js';
import { createAuthRouter } from './auth/routes.js';
import { requireAuth } from './auth/middleware.js';
import { createWorkspaceStore } from './db/workspaceStore.js';
import { recordActivity } from './activity.js';
import { createCorsMiddleware } from './cors.js';
import { HttpError, asyncHandler, createErrorHandler } from './http.js';
import { getLlmConfig, listAnswerProviders } from './llm.js';
import { createHybridRetriever } from './rag/hybrid.js';
import { createChatRateLimiter, createUploadRateLimiter } from './rateLimit.js';
import {
  validateChatBody,
  validateDocument,
  validateFeedback,
  validateLicenseAssessment,
  validatePreferences,
  validateProtectionAssessment,
  validateSessionTitle,
} from './validate.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');

// Earlier turns handed to the answer model as context for follow-up questions.
const HISTORY_TURNS = 6;
const SESSION_TITLE_LENGTH = 52;

function matchesJurisdiction(docJurisdiction, target) {
  if (target === 'All') return true;
  const j = String(docJurisdiction || '').toLowerCase();
  const t = String(target).toLowerCase();
  return j.includes(t) || j.includes('global') || (t === 'eu' && (j.includes('epo') || j.includes('europe')));
}

function titleFromQuery(query) {
  return query.slice(0, SESSION_TITLE_LENGTH) + (query.length > SESSION_TITLE_LENGTH ? '…' : '');
}

function licenseRiskFlags(licenses, distributionModel) {
  const upper = licenses.map((l) => l.toUpperCase());
  const flags = [];

  if (upper.some((l) => l.includes('AGPL'))) {
    flags.push({
      level: 'high',
      license: 'AGPLv3',
      note: 'Triggers network/SaaS source disclosure obligations even without binary distribution.',
    });
  }
  if (upper.some((l) => l === 'GPL' || l.includes('GPL-2') || l.includes('GPL-3') || l.includes('GPLV'))) {
    flags.push({
      level: distributionModel === 'distributed' ? 'high' : 'medium',
      license: 'GPLv2/v3',
      note:
        distributionModel === 'distributed'
          ? 'Strong copyleft applies when linked and distributed to end users (desktop/on-prem/mobile).'
          : 'Internal server-only execution generally does not trigger distribution, but verify dynamic linking/Docker shipping.',
    });
  }
  if (upper.some((l) => l.includes('MPL') || l.includes('LGPL'))) {
    flags.push({
      level: 'medium',
      license: 'MPL 2.0 / LGPL',
      note: 'Weak copyleft: keep modified library/file changes under the same license and support relinking (LGPL).',
    });
  }
  if (upper.some((l) => l.includes('MIT') || l.includes('APACHE') || l.includes('BSD'))) {
    flags.push({
      level: 'low',
      license: 'Permissive (MIT/Apache-2.0/BSD)',
      note: 'Proprietary commercial use allowed; preserve copyright notices and NOTICE file (Apache 2.0).',
    });
  }
  return flags;
}

function protectionRecommendations(visibility, innovationType) {
  const recommendations = [];
  if (visibility === 'client' || visibility === 'hardware') {
    recommendations.push({
      strategy: 'Utility Patent + Copyright',
      fit: 'Primary',
      reason: 'Client-side or hardware-coupled tech is observable and vulnerable to clean-room/reverse engineering; patents protect functional technical improvements.',
    });
  } else {
    recommendations.push({
      strategy: 'Trade Secret (NDA + RBAC) + Copyright',
      fit: 'Primary',
      reason: 'Non-observable server/backend algorithms and model weights avoid the 18-month patent publication disclosure while maintaining indefinite protection.',
    });
  }

  if (innovationType === 'brand') {
    recommendations.unshift({
      strategy: 'Trademark (Nice Class 9 & Class 42)',
      fit: 'Primary',
      reason: 'Protects SaaS/software product name, logo, and domain identity across key commercial markets.',
    });
  }
  return recommendations;
}

export function createApp({
  store = createWorkspaceStore(),
  logger = console,
  limits = {},
} = {}) {
  const app = express();
  const rag = new MultilingualRAGEngine();
  const hybrid = createHybridRetriever();
  const chatLimiter = createChatRateLimiter(limits.chatPerMinute);
  const uploadLimiter = createUploadRateLimiter(limits.uploadsPerHour);

  app.set('trust proxy', 1);
  app.use(createCorsMiddleware());
  app.use(cookieParser());
  app.use(express.json({ limit: '2mb' }));

  const log = (ownerId, action, metadata) => recordActivity(store, ownerId, action, metadata, logger);

  // --- Public Routes ---
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      documents: rag.baseDocs.length,
      chunks: rag.baseChunks.length,
      languages: SUPPORTED_LANGUAGES.length - 1,
      persistence: store.isPostgres ? 'postgres' : 'memory',
      hybridRetrieval: hybrid.status(),
    });
  });

  app.get('/api/languages', (_req, res) => {
    res.json({ languages: SUPPORTED_LANGUAGES });
  });

  app.use('/api/auth', createAuthRouter(store));

  // --- Private Workspace Routes (Auth Required) ---
  app.get('/api/llm/providers', requireAuth, (_req, res) => {
    res.json({ providers: listAnswerProviders() });
  });

  // --- Hybrid Retrieval Sidecar (BM25 + vectors + RRF, optional at runtime) ---
  app.get('/api/retrieval/status', requireAuth, (_req, res) => {
    res.json({ retrieval: hybrid.status() });
  });

  app.post('/api/retrieval/search', requireAuth, chatLimiter, asyncHandler(async (req, res) => {
    const query = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    if (!query) {
      throw new HttpError(400, 'query is required.');
    }
    if (query.length > 2000) {
      throw new HttpError(400, 'query is too long.');
    }
    const mode = ['hybrid', 'lexical', 'semantic'].includes(req.body?.mode) ? req.body.mode : 'hybrid';
    const result = await hybrid.search(query, { topK: Number(req.body?.topK) || 5, mode });
    if (!result.available) {
      // The chat path uses the in-process engine; this endpoint reports honestly
      // instead of pretending it produced evidence.
      res.status(503).json({ ...result, fallback: 'in-process-bm25' });
      return;
    }
    await log(req.user.id, 'retrieval.hybrid', {
      mode: result.mode,
      answerable: result.answerable,
      citations: result.hits.length,
    });
    res.json(result);
  }));

  app.get('/api/preferences', requireAuth, asyncHandler(async (req, res) => {
    const preferences = await store.getPreferences(req.user.id);
    res.json({ preferences });
  }));

  app.put('/api/preferences', requireAuth, asyncHandler(async (req, res) => {
    const preferences = await store.upsertPreferences(req.user.id, validatePreferences(req.body));
    res.json({ preferences });
  }));

  app.get('/api/activity', requireAuth, asyncHandler(async (req, res) => {
    const activity = await store.listActivity({ ownerId: req.user.id, limit: 50 });
    res.json({ activity });
  }));

  app.get('/api/kb', requireAuth, asyncHandler(async (req, res) => {
    const { category = 'All', jurisdiction = 'All', q = '' } = req.query;
    const userDocs = await store.listUserDocuments(req.user.id);
    const allUserVisible = rag.getDocumentsForUser(userDocs);
    const totalChunks = rag.countChunksForUser(userDocs);

    const docs = allUserVisible.filter((doc) => {
      if (category !== 'All' && doc.category.toLowerCase() !== String(category).toLowerCase()) {
        return false;
      }
      if (!matchesJurisdiction(doc.jurisdiction, jurisdiction)) {
        return false;
      }
      if (q) {
        const needle = String(q).toLowerCase();
        const hay = `${doc.title} ${doc.summary} ${(doc.tags || []).join(' ')}`.toLowerCase();
        return hay.includes(needle);
      }
      return true;
    });

    res.json({
      totalDocuments: allUserVisible.length,
      totalChunks,
      baseDocuments: rag.baseDocs.length,
      userDocuments: userDocs.length,
      documents: docs,
    });
  }));

  app.post('/api/kb/ingest', requireAuth, uploadLimiter, asyncHandler(async (req, res) => {
    const document = rag.prepareDocumentPayload(validateDocument(req.body));
    const created = await store.createUserDocument(req.user.id, document);
    await log(req.user.id, 'kb.upload', { documentId: created.id, category: created.category, characters: created.content.length });

    const userDocs = await store.listUserDocuments(req.user.id);
    res.status(201).json({
      document: created,
      totalDocuments: rag.baseDocs.length + userDocs.length,
      totalChunks: rag.countChunksForUser(userDocs),
    });
  }));

  app.delete('/api/kb/:id', requireAuth, asyncHandler(async (req, res) => {
    const removed = await store.deleteUserDocument(req.user.id, req.params.id);
    if (!removed) {
      throw new HttpError(404, 'Custom document not found or built-in document cannot be deleted.');
    }
    await log(req.user.id, 'kb.delete', { documentId: req.params.id });

    const userDocs = await store.listUserDocuments(req.user.id);
    res.json({
      deleted: req.params.id,
      totalDocuments: rag.baseDocs.length + userDocs.length,
      totalChunks: rag.countChunksForUser(userDocs),
    });
  }));

  // --- Private Chat Sessions ---
  app.get('/api/sessions', requireAuth, asyncHandler(async (req, res) => {
    const sessions = await store.listSessions(req.user.id);
    res.json({ sessions });
  }));

  app.post('/api/sessions', requireAuth, asyncHandler(async (req, res) => {
    const title = req.body?.title === undefined ? 'New Session' : validateSessionTitle(req.body);
    const session = await store.createSession(req.user.id, title);
    res.status(201).json({ session });
  }));

  app.get('/api/sessions/:id', requireAuth, asyncHandler(async (req, res) => {
    const found = await store.getSessionWithMessages(req.user.id, req.params.id);
    if (!found) {
      throw new HttpError(404, 'Session not found.');
    }
    res.json(found);
  }));

  app.patch('/api/sessions/:id', requireAuth, asyncHandler(async (req, res) => {
    const updated = await store.renameSession(req.user.id, req.params.id, validateSessionTitle(req.body));
    if (!updated) {
      throw new HttpError(404, 'Session not found.');
    }
    res.json({ session: updated });
  }));

  app.delete('/api/sessions/:id', requireAuth, asyncHandler(async (req, res) => {
    const deleted = await store.deleteSession(req.user.id, req.params.id);
    if (!deleted) {
      throw new HttpError(404, 'Session not found.');
    }
    res.json({ deleted: req.params.id });
  }));

  app.post('/api/chat', requireAuth, chatLimiter, asyncHandler(async (req, res) => {
    const { query, language, jurisdiction, category, provider, sessionId } = validateChatBody(req.body);

    let session = null;
    let history = [];
    if (sessionId) {
      const existing = await store.getSessionWithMessages(req.user.id, sessionId);
      if (!existing) {
        throw new HttpError(404, 'Session not found.');
      }
      session = existing.session;
      history = existing.messages.slice(-HISTORY_TURNS);
    }

    const llmConfig = getLlmConfig(provider);
    const userDocs = await store.listUserDocuments(req.user.id);
    const startedAt = Date.now();
    const response = await rag.generateAnswer({
      query,
      language,
      jurisdiction,
      category,
      userDocs,
      history,
      llmConfig,
      localNotice:
        provider !== 'local' && !llmConfig
          ? `AI answer mode (${provider}) is not configured on this server; answered with the built-in method.`
          : null,
    });
    const latencyMs = Date.now() - startedAt;

    // The conversation is saved only once there is an answer, so no empty sessions pile up.
    if (!session) {
      session = await store.createSession(req.user.id, titleFromQuery(query));
    }
    await store.appendMessage(req.user.id, session.id, { role: 'user', content: query, metadata: {} });
    const assistantMessageId = await store.appendMessage(req.user.id, session.id, {
      role: 'assistant',
      content: response.answer,
      metadata: {
        checklist: response.checklist || [],
        citations: response.citations || [],
        retrieval: response.retrieval || null,
        matchedConcepts: response.matchedConcepts || [],
        detectedLanguage: response.detectedLanguage,
        targetLanguage: response.targetLanguage,
        languageName: response.languageName,
        mode: response.mode,
        latencyMs,
        disclaimer: response.disclaimer,
        grounded: response.grounded,
        confidence: response.confidence,
        coverage: response.coverage,
        verification: response.verification,
      },
    });
    await log(req.user.id, 'chat.question', {
      sessionId: session.id,
      mode: response.mode,
      language: response.detectedLanguage,
      citations: response.citations.length,
      confidence: response.confidence,
      grounded: response.grounded,
      latencyMs,
    });

    res.json({ ...response, session, assistantMessageId });
  }));

  // --- Answer Feedback ---
  app.post('/api/feedback', requireAuth, asyncHandler(async (req, res) => {
    const feedback = validateFeedback(req.body);
    const saved = await store.saveAnswerFeedback(req.user.id, feedback);
    if (!saved) {
      throw new HttpError(404, 'Answer not found.');
    }
    await log(req.user.id, 'feedback.submit', { messageId: feedback.messageId, rating: feedback.rating });
    res.json({ feedback: saved });
  }));

  // --- Private IP Assessment Tools ---
  app.get('/api/assess/history', requireAuth, asyncHandler(async (req, res) => {
    const runs = await store.listToolRuns(req.user.id);
    res.json({ runs });
  }));

  app.post('/api/assess/license', requireAuth, chatLimiter, asyncHandler(async (req, res) => {
    const { licenses, distributionModel, language } = validateLicenseAssessment(req.body);
    const query = `open source license compliance ${licenses.join(' ')} distribution model ${distributionModel} copyleft agpl gpl apache mit sbom`;
    const userDocs = await store.listUserDocuments(req.user.id);
    const result = await rag.generateAnswer({
      query,
      language,
      category: 'Open Source',
      userDocs,
    });

    const riskFlags = licenseRiskFlags(licenses, distributionModel);
    await store.createToolRun(req.user.id, {
      toolType: 'oss-license',
      inputPayload: { licenses, distributionModel, language },
      outputPayload: { riskFlags, citations: result.citations?.slice(0, 3) || [] },
    });
    await log(req.user.id, 'tool.license', { licenses, distributionModel });

    res.json({ ...result, riskFlags });
  }));

  app.post('/api/assess/protection', requireAuth, chatLimiter, asyncHandler(async (req, res) => {
    const { visibility, innovationType, jurisdiction, language } = validateProtectionAssessment(req.body);
    const query = `software ${innovationType} ${visibility} patent vs trade secret copyright ${jurisdiction}`;
    const userDocs = await store.listUserDocuments(req.user.id);
    const result = await rag.generateAnswer({
      query,
      language,
      jurisdiction,
      userDocs,
    });

    const recommendations = protectionRecommendations(visibility, innovationType);
    await store.createToolRun(req.user.id, {
      toolType: 'ip-protection',
      inputPayload: { visibility, innovationType, jurisdiction, language },
      outputPayload: { recommendations, citations: result.citations?.slice(0, 3) || [] },
    });
    await log(req.user.id, 'tool.protection', { visibility, innovationType, jurisdiction });

    res.json({ ...result, recommendations });
  }));

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Not found.' });
  });

  // Serve built frontend in production (SPA fallback excluding /api)
  if (fs.existsSync(DIST_DIR)) {
    app.use(express.static(DIST_DIR));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path === '/api') return next();
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.use(createErrorHandler(logger));

  return app;
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const PORT = Number(process.env.PORT) || 3001;
  // Render (and most hosts) need the server to bind on all interfaces.
  const HOST = process.env.HOST || (process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');
  const store = createWorkspaceStore();
  store
    .init()
    .then(() => {
      const app = createApp({ store });
      app.listen(PORT, HOST, () => {
        console.log(`LexTech Multilingual IP RAG Server listening on http://${HOST}:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to initialize workspace store:', err);
      process.exit(1);
    });
}
