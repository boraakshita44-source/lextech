import { ipKeyGenerator, rateLimit } from 'express-rate-limit';

// Counts per signed-in user; falls back to the caller's network for anonymous requests.
const userKey = (req) => req.user?.id || ipKeyGenerator(req.ip);

function createLimiter({ windowMs, max, message }) {
  return rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: userKey,
    message: { error: message },
  });
}

export const createChatRateLimiter = (max = 20) =>
  createLimiter({
    windowMs: 60 * 1000,
    max,
    message: 'Too many questions in a short time. Please wait a minute and try again.',
  });

export const createUploadRateLimiter = (max = 30) =>
  createLimiter({
    windowMs: 60 * 60 * 1000,
    max,
    message: 'Too many uploads in a short time. Please try again later.',
  });
