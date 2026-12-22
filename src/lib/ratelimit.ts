import { Ratelimit } from "@upstash/ratelimit";
import { isRedisConfigured, redis } from "./redis";

export type RateLimitAction =
  | "project_submit"
  | "auth_attempt"
  | "auth_ip"
  | "signup_attempt"
  | "signup_ip"
  | "api";

interface LimitConfig {
  tokens: number;
  window: `${number} ${"s" | "m" | "h" | "d"}`;
  windowMs: number;
}

export const RATE_LIMITS: Record<RateLimitAction, LimitConfig> = {
  project_submit: { tokens: 5, window: "10 m", windowMs: 10 * 60 * 1000 },
  auth_attempt: { tokens: 10, window: "1 m", windowMs: 60 * 1000 },
  auth_ip: { tokens: 1800, window: "1 m", windowMs: 60 * 1000 },
  signup_attempt: { tokens: 5, window: "10 m", windowMs: 10 * 60 * 1000 },
  signup_ip: { tokens: 1200, window: "10 m", windowMs: 10 * 60 * 1000 },
  api: { tokens: 60, window: "1 m", windowMs: 60 * 1000 },
};

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

const limiters = new Map<RateLimitAction, Ratelimit>();

function getLimiter(action: RateLimitAction): Ratelimit | null {
  if (!redis) return null;
  const cached = limiters.get(action);
  if (cached) return cached;

  const cfg = RATE_LIMITS[action];
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(cfg.tokens, cfg.window),
    prefix: `zb:rl:${action}`,
    analytics: false,
  });
  limiters.set(action, limiter);
  return limiter;
}

// Local sliding-window fallback so dev works without Upstash credentials.
const memoryHits = new Map<string, number[]>();

function memoryLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const hits = (memoryHits.get(key) ?? []).filter((t) => now - t < windowMs);
  const success = hits.length < limit;
  if (success) hits.push(now);
  memoryHits.set(key, hits);
  if (memoryHits.size > 5000) {
    for (const [k, v] of memoryHits) {
      if (!v.some((t) => now - t < windowMs)) memoryHits.delete(k);
    }
  }
  return {
    success,
    limit,
    remaining: Math.max(0, limit - hits.length),
    reset: (hits[0] ?? now) + windowMs,
  };
}

export async function checkRateLimit(
  action: RateLimitAction,
  identifier: string
): Promise<RateLimitResult> {
  const cfg = RATE_LIMITS[action];
  const limiter = getLimiter(action);

  if (limiter) {
    try {
      const res = await limiter.limit(identifier);
      return {
        success: res.success,
        limit: res.limit,
        remaining: res.remaining,
        reset: res.reset,
      };
    } catch (error) {
      console.error("[ratelimit] Upstash failed, using local fallback:", error);
    }
  }

  return memoryLimit(`mem:${action}:${identifier}`, cfg.tokens, cfg.windowMs);
}

export function rateLimitBackend(): "upstash" | "memory" {
  return isRedisConfigured ? "upstash" : "memory";
}
