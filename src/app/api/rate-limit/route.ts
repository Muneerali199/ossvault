import { NextResponse } from "next/server";
import {
  checkRateLimit,
  type RateLimitAction,
} from "@/lib/ratelimit";

export const runtime = "nodejs";

const ACTIONS: RateLimitAction[] = [
  "project_submit",
  "auth_attempt",
  "auth_ip",
  "signup_attempt",
  "signup_ip",
  "api",
];

function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export async function POST(req: Request) {
  let body: { action?: string; key?: string } = {};
  try {
    body = (await req.json()) as { action?: string; key?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.action || !ACTIONS.includes(body.action as RateLimitAction)) {
    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }

  const action = body.action as RateLimitAction;
  const ip = clientIp(req);
  const identifier = `${ip}:${(body.key ?? "").slice(0, 80)}`;
  const result = await checkRateLimit(action, identifier);

  if (!result.success) {
    const retryAfter = Math.max(
      1,
      Math.ceil((result.reset - Date.now()) / 1000)
    );
    return NextResponse.json(
      {
        success: false,
        error: "Too many requests. Please wait a moment and try again.",
        limit: result.limit,
        remaining: 0,
        reset: result.reset,
      },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  return NextResponse.json({
    success: true,
    limit: result.limit,
    remaining: result.remaining,
    reset: result.reset,
  });
}
