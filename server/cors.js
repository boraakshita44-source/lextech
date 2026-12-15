import cors from 'cors';
import { getAllowedOrigins } from './config.js';
import { HttpError } from './http.js';

// Only listed websites may call the API with credentials. A request without an
// Origin header (same-origin, server-to-server, tests) is always allowed.
// Requests from the site itself (same origin) are also allowed, so the built
// frontend can load its assets and call the API on any host.
export function createCorsMiddleware() {
  const allowed = getAllowedOrigins();
  return (req, res, next) => {
    const selfOrigin = `${req.protocol}://${req.get('host')}`;
    return cors({
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
      maxAge: 600,
      origin(origin, callback) {
        if (!origin || origin === selfOrigin || allowed.has(origin)) return callback(null, true);
        return callback(new HttpError(403, 'This website is not allowed to call the API.'));
      },
    })(req, res, next);
  };
}

