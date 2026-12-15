import fs from 'node:fs';
import pg from 'pg';

const { Pool } = pg;

// Hosted databases must present a certificate that Node trusts. A provider whose
// certificate chain is not in that list gets its CA supplied through DATABASE_SSL_CA_FILE.
function resolveSsl(connectionString) {
  let hostname = '';
  try {
    hostname = new URL(connectionString).hostname.toLowerCase();
  } catch (err) {
    throw new Error('DATABASE_URL is not a valid connection string.', { cause: err });
  }

  const isLocal = hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
  if (isLocal) return false;

  const caFile = process.env.DATABASE_SSL_CA_FILE;
  const ssl = { rejectUnauthorized: true };
  if (caFile) ssl.ca = fs.readFileSync(caFile, 'utf8');
  return ssl;
}

export function createPgPool(connectionString = process.env.DATABASE_URL) {
  if (!connectionString || !String(connectionString).trim()) {
    throw new Error('DATABASE_URL environment variable is not set.');
  }

  const url = String(connectionString).trim();
  return new Pool({
    connectionString: url,
    ssl: resolveSsl(url),
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });
}
