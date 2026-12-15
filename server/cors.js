import cors from 'cors';
import { getAllowedOrigins } from './config.js';
import { HttpError } from './http.js';

// Only listed websites may call the API with credentials. A request without an
// Origin header (same-origin, server-to-server, tests) is always allowed.
export function createCorsMiddleware() {
  const allowed = getAllowedOrigins();
  return cors({
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    maxAge: 600,
    origin(origin, callback) {
      if (!origin || allowed.has(origin)) return callback(null, true);
      return callback(new HttpError(403, 'This website is not allowed to call the API.'));
    },
  });
}
