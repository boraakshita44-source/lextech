import assert from 'node:assert/strict';
import http from 'node:http';
import { Duplex } from 'node:stream';

/**
 * Sends a request straight into an Express app without opening a port.
 * `body` may be an object (sent as JSON) or a string (sent exactly as given).
 */
export function dispatchExpress(app, { method = 'GET', url = '/', body = null, headers = {} }) {
  return new Promise((resolve, reject) => {
    const socket = new Duplex({
      read() {},
      write(_chunk, _enc, cb) {
        cb();
      },
    });
    socket.remoteAddress = '127.0.0.1';

    const payload =
      body === null || body === undefined ? null : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body), 'utf8');
    const req = new http.IncomingMessage(socket);
    req.method = method;
    req.url = url;
    req.headers = {
      host: 'localhost',
      ...headers,
      ...(payload
        ? {
            'content-type': 'application/json',
            'content-length': String(payload.length),
          }
        : {}),
    };

    const res = new http.ServerResponse(req);
    const chunks = [];
    const origWrite = res.write.bind(res);
    const origEnd = res.end.bind(res);

    res.write = (chunk, encoding, cb) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      return origWrite(chunk, encoding, cb);
    };

    res.end = (chunk, encoding, cb) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      const raw = Buffer.concat(chunks).toString('utf8');
      let parsed = raw;
      try {
        parsed = raw ? JSON.parse(raw) : null;
      } catch {
        // leave raw string
      }
      resolve({ status: res.statusCode, data: parsed, headers: res.getHeaders() });
      return origEnd(chunk, encoding, cb);
    };

    res.on('error', reject);
    app(req, res);

    if (payload) {
      req.push(payload);
    }
    req.push(null);
  });
}

export async function signupAndGetCookie(app, { fullName, email, password = 'StrongPassword123!' }) {
  const res = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/auth/signup',
    body: { fullName, email, password },
  });
  assert.equal(res.status, 201);
  const setCookie = res.headers['set-cookie'];
  const firstCookie = Array.isArray(setCookie) ? setCookie[0] : String(setCookie);
  return {
    user: res.data.user,
    cookie: firstCookie.split(';')[0],
  };
}

export async function sendChat(app, cookie, body) {
  const res = await dispatchExpress(app, {
    method: 'POST',
    url: '/api/chat',
    headers: { cookie },
    body,
  });
  assert.equal(res.status, 200, JSON.stringify(res.data));
  return res.data;
}

// A logger that keeps what would have been printed, so tests can assert on it.
export function createTestLogger() {
  const errors = [];
  return {
    errors,
    logger: {
      error(...args) {
        errors.push(args.map(String).join(' '));
      },
      warn() {},
      log() {},
    },
  };
}

// Sets environment variables for the duration of `fn` and restores them afterwards.
export async function withEnv(values, fn) {
  const previous = {};
  for (const [name, value] of Object.entries(values)) {
    previous[name] = process.env[name];
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  try {
    return await fn();
  } finally {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
}
