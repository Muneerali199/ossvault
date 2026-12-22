import { cookies, headers } from "next/headers";
import {
  createHash,
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
import { sql } from "./db";
import { redis } from "./redis";

const scrypt = promisify(scryptCallback) as (
  password: string,
  salt: string,
  keylen: number
) => Promise<Buffer>;

export const SESSION_COOKIE = "zb_session";
export const AUTH_HINT_COOKIE = "zb_authed";
const SESSION_DAYS = 30;
const SESSION_MAX_AGE = SESSION_DAYS * 86_400;

const SESSION_CACHE_PREFIX = "zb:cache:session:";
const SESSION_CACHE_TTL_SECONDS = 60;
const LOCAL_SESSION_TTL_MS = 15_000;
const LOCAL_SESSION_MAX = 2000;

export interface DbUser {
  id: string;
  name: string;
  email: string;
}

const localSessionCache = new Map<
  string,
  { user: DbUser; expiresAt: number }
>();

function readLocalSessionCache(tokenHash: string): DbUser | null {
  const entry = localSessionCache.get(tokenHash);
  if (!entry) return null;
  if (entry.expiresAt <= Date.now()) {
    localSessionCache.delete(tokenHash);
    return null;
  }
  return entry.user;
}

function writeLocalSessionCache(tokenHash: string, user: DbUser) {
  if (localSessionCache.size >= LOCAL_SESSION_MAX) {
    const oldest = localSessionCache.keys().next().value;
    if (oldest) localSessionCache.delete(oldest);
  }
  localSessionCache.set(tokenHash, {
    user,
    expiresAt: Date.now() + LOCAL_SESSION_TTL_MS,
  });
}

async function readCachedSession(tokenHash: string): Promise<DbUser | null> {
  const local = readLocalSessionCache(tokenHash);
  if (local) return local;
  if (!redis) return null;
  try {
    const cached = await redis.get<DbUser>(
      `${SESSION_CACHE_PREFIX}${tokenHash}`
    );
    if (
      cached &&
      typeof cached.id === "string" &&
      typeof cached.email === "string"
    ) {
      writeLocalSessionCache(tokenHash, cached);
      return cached;
    }
  } catch {
    // cache is best-effort
  }
  return null;
}

async function cacheSession(tokenHash: string, user: DbUser) {
  writeLocalSessionCache(tokenHash, user);
  if (!redis) return;
  try {
    await redis.set(`${SESSION_CACHE_PREFIX}${tokenHash}`, user, {
      ex: SESSION_CACHE_TTL_SECONDS,
    });
  } catch {
    // cache is best-effort
  }
}

async function dropCachedSession(tokenHash: string) {
  localSessionCache.delete(tokenHash);
  if (!redis) return;
  try {
    await redis.del(`${SESSION_CACHE_PREFIX}${tokenHash}`);
  } catch {
    // cache is best-effort
  }
}

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derived = await scrypt(password, salt, 64);
  return `s1$${salt}$${derived.toString("hex")}`;
}

export async function verifyPassword(
  password: string,
  stored: string
): Promise<boolean> {
  const [version, salt, hashHex] = stored.split("$");
  if (version !== "s1" || !salt || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  if (!expected.length) return false;
  const actual = await scrypt(password, salt, expected.length);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

async function cookieSecurity() {
  const hdrs = await headers();
  const host = hdrs.get("host") ?? "";
  const proto = hdrs.get("x-forwarded-proto");
  const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
  const secure =
    process.env.NODE_ENV === "production" && !isLocal ? true : proto === "https";
  return { secure };
}

export async function createSession(userId: string): Promise<void> {
  if (!sql) throw new Error("Database not configured");
  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await sql`
    INSERT INTO zb_sessions (user_id, token_hash, expires_at)
    VALUES (${userId}, ${tokenHash}, ${expiresAt.toISOString()})
  `;
  const store = await cookies();
  const { secure } = await cookieSecurity();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  store.set(AUTH_HINT_COOKIE, "1", {
    httpOnly: false,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    const tokenHash = hashToken(token);
    if (sql) {
      await sql`DELETE FROM zb_sessions WHERE token_hash = ${tokenHash}`;
    }
    await dropCachedSession(tokenHash);
  }
  const { secure } = await cookieSecurity();
  store.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 0,
  });
  store.set(AUTH_HINT_COOKIE, "", {
    httpOnly: false,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentUser(): Promise<DbUser | null> {
  if (!sql) return null;
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const tokenHash = hashToken(token);
  const cached = await readCachedSession(tokenHash);
  if (cached) return cached;

  const rows = (await sql`
    SELECT u.id, u.name, u.email, s.expires_at
    FROM zb_sessions s
    JOIN zb_users u ON u.id = s.user_id
    WHERE s.token_hash = ${tokenHash}
    LIMIT 1
  `) as Array<{
    id: string;
    name: string;
    email: string;
    expires_at: string | Date;
  }>;

  const row = rows[0];
  if (!row) return null;

  if (new Date(row.expires_at).getTime() < Date.now()) {
    await sql`DELETE FROM zb_sessions WHERE token_hash = ${tokenHash}`;
    await dropCachedSession(tokenHash);
    return null;
  }

  const user: DbUser = { id: row.id, name: row.name, email: row.email };
  await cacheSession(tokenHash, user);
  return user;
}

export function tooManyResponse(reset: number) {
  const retryAfter = Math.max(1, Math.ceil((reset - Date.now()) / 1000));
  return {
    error: "Too many requests. Please wait a moment and try again.",
    retryAfter,
  };
}
