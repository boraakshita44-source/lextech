import express from 'express';
import bcrypt from 'bcryptjs';
import {
  signAuthToken,
  setAuthCookie,
  clearAuthCookie,
  extractUserFromRequest,
  createAuthRateLimiter,
} from './middleware.js';

import { recordActivity } from '../activity.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A failed timestamp must not fail the sign-in itself.
function markLogin(user, userStore) {
  userStore.recordLogin(user.id).catch((err) => {
    console.error('[LexTech AI] Could not record the login time:', err);
  });
}

export function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    createdAt: user.createdAt,
    role: user.role || 'user',
  };
}

export function createAuthRouter(userStore) {
  const router = express.Router();
  const limiter = createAuthRateLimiter();

  router.use(limiter);

  router.post('/signup', async (req, res) => {
    try {
      const { fullName, email, password } = req.body || {};

      if (!fullName || String(fullName).trim().length < 2) {
        return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
      }
      if (!email || !EMAIL_REGEX.test(String(email).trim())) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!password || String(password).length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters.' });
      }

      const passwordHash = await bcrypt.hash(String(password), 10);
      const user = await userStore.create({
        fullName: String(fullName).trim(),
        email: String(email).trim().toLowerCase(),
        passwordHash,
      });

      const token = signAuthToken(user);
      setAuthCookie(res, token);
      markLogin(user, userStore);
      await recordActivity(userStore, user.id, 'auth.signup');

      return res.status(201).json({ user: sanitizeUser(user) });
    } catch (err) {
      if (err.code === 'EMAIL_EXISTS') {
        return res.status(409).json({ error: err.message });
      }
      console.error('[LexTech AI] Signup failed:', err);
      return res.status(500).json({ error: 'Unable to create account right now.' });
    }
  });

  router.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body || {};

      if (!email || !EMAIL_REGEX.test(String(email).trim())) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!password) {
        return res.status(400).json({ error: 'Password is required.' });
      }

      const user = await userStore.findByEmail(String(email).trim().toLowerCase());
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const ok = await bcrypt.compare(String(password), user.passwordHash);
      if (!ok) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const token = signAuthToken(user);
      setAuthCookie(res, token);
      markLogin(user, userStore);
      await recordActivity(userStore, user.id, 'auth.login');

      return res.json({ user: sanitizeUser(user) });
    } catch (err) {
      console.error('[LexTech AI] Login failed:', err);
      return res.status(500).json({ error: 'Unable to log in right now.' });
    }
  });

  router.post('/logout', (_req, res) => {
    clearAuthCookie(res);
    return res.json({ ok: true });
  });

  router.get('/me', async (req, res) => {
    const tokenUser = extractUserFromRequest(req);
    if (!tokenUser) {
      return res.status(401).json({ error: 'Not authenticated.' });
    }
    const user = await userStore.findById(tokenUser.id);
    if (!user) {
      clearAuthCookie(res);
      return res.status(401).json({ error: 'Session expired.' });
    }
    return res.json({ user: sanitizeUser(user) });
  });

  return router;
}
