/**
 * Error with a status code that is safe to show to the user.
 * Errors without a status are treated as unexpected and never expose their message.
 */
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// Lets route handlers throw instead of repeating try/catch in every route.
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

const BODY_ERRORS = {
  'entity.parse.failed': [400, 'Request body must be valid JSON.'],
  'entity.too.large': [413, 'Request body is too large.'],
};

export function createErrorHandler(logger = console) {
  return function errorHandler(err, req, res, next) {
    const bodyError = BODY_ERRORS[err?.type];
    const status = err?.status || bodyError?.[0] || 500;

    if (status >= 500) {
      logger.error(`[LexTech AI] ${req.method} ${req.originalUrl} failed:`, err);
    }
    if (res.headersSent) {
      return next(err);
    }
    const message = bodyError
      ? bodyError[1]
      : err?.status
        ? err.message
        : 'Something went wrong. Please try again.';
    return res.status(status).json({ error: message });
  };
}
