/**
 * Client for the Python hybrid retrieval sidecar (BM25 + dense vectors + RRF).
 *
 * The Node app keeps working exactly as before when the sidecar is not running:
 * `search()` never throws, it reports `available: false` and the caller falls
 * back to the in-process engine. Two guards keep that safe:
 *
 *   * a hard request timeout, so a hung sidecar cannot hang a chat turn;
 *   * a circuit breaker, so a dead sidecar costs one failed probe per cooldown
 *     instead of one timeout per user message.
 *
 * The response is also re-validated here: a hit without a source id or evidence
 * text is dropped, and a non-answerable result never exposes evidence. That way
 * a sidecar bug cannot turn into an uncited answer in the UI.
 */

const DEFAULTS = {
  timeoutMs: 1500,
  failureThreshold: 3,
  cooldownMs: 30_000,
  maxTopK: 10,
};

function readNumber(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function normalizeHits(rawHits, { maxTopK, answerable }) {
  if (!answerable || !Array.isArray(rawHits)) return [];
  const hits = [];
  for (const raw of rawHits) {
    if (hits.length >= maxTopK) break;
    if (!raw || typeof raw !== 'object') continue;
    const source = typeof raw.source === 'string' ? raw.source.trim() : '';
    const evidence = typeof raw.evidence === 'string' ? raw.evidence.trim() : '';
    if (!source || evidence.length < 20) continue;
    hits.push({
      n: hits.length + 1,
      id: typeof raw.id === 'string' ? raw.id : `${source}#${raw.page ?? 0}`,
      source,
      title: typeof raw.title === 'string' ? raw.title : source,
      page: Number.isFinite(Number(raw.page)) ? Number(raw.page) : null,
      score: Number(raw.score) || 0,
      bm25: Number(raw.bm25) || 0,
      cosine: Number(raw.cosine) || 0,
      evidence,
    });
  }
  return hits;
}

export function createHybridRetriever({
  baseUrl = process.env.HYBRID_RAG_URL || '',
  timeoutMs = readNumber(process.env.HYBRID_RAG_TIMEOUT_MS, DEFAULTS.timeoutMs),
  failureThreshold = DEFAULTS.failureThreshold,
  cooldownMs = DEFAULTS.cooldownMs,
  fetchImpl = globalThis.fetch,
  now = () => Date.now(),
} = {}) {
  const url = String(baseUrl || '').replace(/\/+$/, '');
  let consecutiveFailures = 0;
  let openUntil = 0;
  let lastError = null;

  function status() {
    return {
      configured: Boolean(url),
      url: url || null,
      available: Boolean(url) && now() >= openUntil,
      circuitOpenUntil: openUntil > now() ? new Date(openUntil).toISOString() : null,
      consecutiveFailures,
      lastError,
      timeoutMs,
    };
  }

  async function post(path, payload) {
    if (!url) {
      return { available: false, reason: 'not_configured', hits: [], answerable: false };
    }
    if (now() < openUntil) {
      return { available: false, reason: 'circuit_open', hits: [], answerable: false };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(`${url}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`sidecar HTTP ${response.status}`);
      }
      const data = await response.json();
      consecutiveFailures = 0;
      lastError = null;
      return data;
    } catch (error) {
      consecutiveFailures += 1;
      lastError = error?.name === 'AbortError' ? `timeout after ${timeoutMs}ms` : String(error?.message || error);
      if (consecutiveFailures >= failureThreshold) {
        openUntil = now() + cooldownMs;
      }
      return { available: false, reason: 'unreachable', error: lastError, hits: [], answerable: false };
    } finally {
      clearTimeout(timer);
    }
  }

  async function search(query, { topK = 5, mode = 'hybrid' } = {}) {
    const text = typeof query === 'string' ? query.trim() : '';
    if (!text) {
      return { available: false, reason: 'empty_query', hits: [], answerable: false };
    }

    const clampedTopK = Math.min(DEFAULTS.maxTopK, Math.max(1, Number(topK) || 5));
    const data = await post('/search', { query: text, top_k: clampedTopK, mode });

    if (data.available === false) {
      return { ...data, hits: [] };
    }

    const answerable = data.answerable === true;
    return {
      available: true,
      answerable,
      reason: answerable ? null : data.reason || 'no_relevant_passage',
      mode: typeof data.mode === 'string' ? data.mode : mode,
      counts: data.counts || null,
      hits: normalizeHits(data.hits, { maxTopK: clampedTopK, answerable }),
    };
  }

  function resetCircuit() {
    consecutiveFailures = 0;
    openUntil = 0;
    lastError = null;
  }

  return { search, status, resetCircuit };
}
