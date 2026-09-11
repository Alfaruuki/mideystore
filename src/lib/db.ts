import { cache } from 'react';
import { Pool } from 'pg';

/**
 * Cloudflare Workers (and similar serverless runtimes) cannot create TCP sockets or
 * connection pools in global scope and share them across requests:
 * https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/#considerations
 *
 * The pool is therefore created per request, and `maxUses: 1` stops a connection from
 * being reused by a later request: https://opennext.js.org/cloudflare/howtos/db
 *
 * Schema creation is intentionally NOT done here anymore - it lives in
 * `scripts/migrate.mjs` (npm run db:migrate) so no DDL runs on request or cold start.
 *
 * NOTE: when this app is deployed behind Cloudflare Hyperdrive, the connection string
 * comes from the HYPERDRIVE binding rather than DATABASE_URL. That requires the
 * `@opennextjs/cloudflare` adapter, e.g.:
 *
 *   import { getCloudflareContext } from '@opennextjs/cloudflare';
 *   const { env } = getCloudflareContext();
 *   connectionString = env.HYPERDRIVE?.connectionString ?? process.env.DATABASE_URL;
 */
export const getPool = cache(() => {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error('Database connection string is not configured');
  }

  // pg detects the Cloudflare runtime the same way (see pg/lib/stream.js).
  const isWorkersRuntime =
    typeof navigator === 'object' &&
    navigator !== null &&
    (navigator as { userAgent?: string }).userAgent === 'Cloudflare-Workers';

  return new Pool({
    connectionString,
    maxUses: 1,
    // Railway presents a certificate that is not in Node's trust store, so TLS is
    // negotiated without CA verification (needed on Vercel/Node). Workers verify
    // certificates themselves and ignore this option, so it is omitted there.
    ...(isWorkersRuntime ? {} : { ssl: { rejectUnauthorized: false } }),
  });
});
