import { Redis } from "@upstash/redis";

const url = process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN;

export const isRedisConfigured = Boolean(url && token);

/**
 * Server-only Upstash Redis client (HTTP/REST — safe in serverless and edge).
 * Returns null when the env vars are not set so the app still runs locally.
 */
export const redis = isRedisConfigured
  ? new Redis({
      url: url as string,
      token: token as string,
      enableAutoPipelining: true,
      retry: { retries: 3 },
    })
  : null;

export async function redisPing(): Promise<boolean> {
  if (!redis) return false;
  try {
    return (await redis.ping()) === "PONG";
  } catch {
    return false;
  }
}
