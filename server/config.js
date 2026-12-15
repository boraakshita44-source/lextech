import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Node's built-in .env loader. Values already set in the real environment always win,
// so hosting platforms can override the file.
const envFile = path.join(ROOT, '.env');
if (fs.existsSync(envFile)) {
  try {
    process.loadEnvFile(envFile);
  } catch (err) {
    console.warn(`[LexTech AI] Could not read ${envFile}: ${err.message}`);
  }
}

export const isProduction = () => process.env.NODE_ENV === 'production';

// The Vite dev server proxies /api to this server and keeps the browser's Origin header.
const DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173'];

export function getAllowedOrigins() {
  const configured = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  return new Set(isProduction() ? configured : [...configured, ...DEV_ORIGINS]);
}

function listFromEnv(name) {
  return (process.env[name] || '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email) {
  const admins = listFromEnv('ADMIN_EMAILS');
  return admins.includes(String(email || '').trim().toLowerCase());
}

export function trimEnv(name) {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : null;
}
