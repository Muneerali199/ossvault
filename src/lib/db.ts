import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL;

export const isDatabaseConfigured = Boolean(databaseUrl);

/**
 * Server-only Neon Postgres client over HTTP (serverless friendly).
 * Uses the pooled DATABASE_URL; null when env is missing so local demo mode works.
 */
export const sql = databaseUrl ? neon(databaseUrl) : null;

export async function dbPing(): Promise<boolean> {
  if (!sql) return false;
  try {
    await sql`SELECT 1 AS ok`;
    return true;
  } catch {
    return false;
  }
}
