import { trimEnv } from './config.js';

/**
 * Answer providers read their keys from the server environment only. Keys never
 * pass through the browser, so no user can read or spend another user's key.
 */
export function getLlmConfig(provider) {
  if (provider === 'gemini') {
    const apiKey = trimEnv('GEMINI_API_KEY');
    if (!apiKey) return null;
    return { provider, apiKey, model: trimEnv('GEMINI_MODEL') || 'gemini-2.5-flash' };
  }
  if (provider === 'openai') {
    const apiKey = trimEnv('OPENAI_API_KEY');
    if (!apiKey) return null;
    return {
      provider,
      apiKey,
      model: trimEnv('OPENAI_MODEL') || 'gpt-4o-mini',
      baseUrl: trimEnv('OPENAI_BASE_URL') || 'https://api.openai.com/v1',
    };
  }
  return null;
}

export function listAnswerProviders() {
  return {
    local: true,
    gemini: Boolean(getLlmConfig('gemini')),
    openai: Boolean(getLlmConfig('openai')),
  };
}
