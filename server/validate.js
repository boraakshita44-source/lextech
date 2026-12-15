import { HttpError } from './http.js';
import { SUPPORTED_LANGUAGES } from './rag/multilingual.js';

export const MAX_QUERY_LENGTH = 4000;
export const MAX_DOCUMENT_LENGTH = 200_000;

export const JURISDICTIONS = ['All', 'US', 'EU', 'India', 'Global'];
export const KNOWLEDGE_TOPICS = [
  'All',
  'Patents',
  'Open Source',
  'Copyright & AI',
  'Trade Secrets',
  'Trademarks',
  'Tech Contracts',
  'Data & AI Governance',
  'Custom Policy',
];
export const ANSWER_PROVIDERS = ['local', 'gemini', 'openai'];
export const THEMES = ['light', 'dark'];

const LANGUAGE_CODES = SUPPORTED_LANGUAGES.map((l) => l.code);
const TOOL_JURISDICTIONS = JURISDICTIONS.filter((j) => j !== 'All');

function text(value, { field, max, min = 1 }) {
  if (typeof value !== 'string' || value.trim().length < min) {
    throw new HttpError(400, `${field} is required.`);
  }
  const trimmed = value.trim();
  if (trimmed.length > max) {
    throw new HttpError(400, `${field} must be at most ${max} characters.`);
  }
  return trimmed;
}

function oneOf(value, allowed, field) {
  if (typeof value !== 'string' || !allowed.includes(value)) {
    throw new HttpError(400, `${field} must be one of: ${allowed.join(', ')}.`);
  }
  return value;
}

// A missing value falls back to the default; a present value must be valid.
function optionalOneOf(value, allowed, field, fallback) {
  if (value === undefined || value === null || value === '') return fallback;
  return oneOf(value, allowed, field);
}

export function validateChatBody(body = {}) {
  return {
    query: text(body.query, { field: 'query', max: MAX_QUERY_LENGTH }),
    language: optionalOneOf(body.language, LANGUAGE_CODES, 'language', 'auto'),
    jurisdiction: optionalOneOf(body.jurisdiction, JURISDICTIONS, 'jurisdiction', 'All'),
    category: optionalOneOf(body.category, KNOWLEDGE_TOPICS, 'category', 'All'),
    provider: optionalOneOf(body.provider, ANSWER_PROVIDERS, 'provider', 'local'),
    sessionId: body.sessionId == null ? null : text(body.sessionId, { field: 'sessionId', max: 80 }),
  };
}

// Only the keys that were sent are checked, so a partial update leaves the rest untouched.
export function validatePreferences(body = {}) {
  const patch = {};
  if (body.language !== undefined) {
    patch.language = optionalOneOf(body.language, LANGUAGE_CODES, 'language', 'auto');
  }
  if (body.jurisdiction !== undefined) {
    patch.jurisdiction = optionalOneOf(body.jurisdiction, JURISDICTIONS, 'jurisdiction', 'All');
  }
  if (body.topic !== undefined) {
    patch.topic = optionalOneOf(body.topic, KNOWLEDGE_TOPICS, 'topic', 'All');
  }
  if (body.theme !== undefined) {
    patch.theme = optionalOneOf(body.theme, THEMES, 'theme', 'light');
  }
  return patch;
}

export function validateDocument(body = {}) {
  const tags = Array.isArray(body.tags)
    ? body.tags
    : String(body.tags ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
  if (tags.length > 20) {
    throw new HttpError(400, 'A document can have at most 20 tags.');
  }
  return {
    title: text(body.title, { field: 'title', max: 200 }),
    category: optionalOneOf(body.category, KNOWLEDGE_TOPICS.filter((t) => t !== 'All'), 'category', 'Custom Policy'),
    jurisdiction: text(body.jurisdiction ?? 'Global', { field: 'jurisdiction', max: 60 }),
    tags: tags.map((tag) => text(tag, { field: 'each tag', max: 40 })),
    content: text(body.content, { field: 'content', max: MAX_DOCUMENT_LENGTH }),
  };
}

export function validateSessionTitle(body = {}) {
  return text(body.title, { field: 'title', max: 80 });
}

export function validateFeedback(body = {}) {
  const rating = Number(body.rating);
  if (rating !== 1 && rating !== -1) {
    throw new HttpError(400, 'rating must be 1 or -1.');
  }
  return {
    messageId: text(body.messageId, { field: 'messageId', max: 80 }),
    rating,
    comment: typeof body.comment === 'string' ? body.comment.trim().slice(0, 1000) : '',
  };
}

export function validateLicenseAssessment(body = {}) {
  const list = Array.isArray(body.licenses) ? body.licenses : [body.licenses];
  if (list.length === 0 || list.some((l) => typeof l !== 'string' || !l.trim())) {
    throw new HttpError(400, 'licenses must list at least one license.');
  }
  return {
    licenses: list.map((l) => text(l, { field: 'each license', max: 40 })),
    distributionModel: optionalOneOf(body.distributionModel, ['saas', 'distributed', 'internal'], 'distributionModel', 'saas'),
    language: optionalOneOf(body.language, LANGUAGE_CODES.filter((c) => c !== 'auto'), 'language', 'en'),
  };
}

export function validateProtectionAssessment(body = {}) {
  return {
    visibility: optionalOneOf(body.visibility, ['backend', 'client', 'hardware'], 'visibility', 'backend'),
    innovationType: optionalOneOf(body.innovationType, ['algorithm', 'protocol', 'api', 'brand'], 'innovationType', 'algorithm'),
    jurisdiction: optionalOneOf(body.jurisdiction, TOOL_JURISDICTIONS, 'jurisdiction', 'US'),
    language: optionalOneOf(body.language, LANGUAGE_CODES.filter((c) => c !== 'auto'), 'language', 'en'),
  };
}
