// Writes one activity entry. Logging must never break the request that caused it.
export async function recordActivity(store, ownerId, action, metadata = {}, logger = console) {
  try {
    await store.logActivity(ownerId, action, metadata);
  } catch (err) {
    logger.error(`[LexTech AI] Could not record activity "${action}":`, err);
  }
}
