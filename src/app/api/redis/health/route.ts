import { NextResponse } from "next/server";
import { isRedisConfigured, redisPing } from "@/lib/redis";
import { rateLimitBackend } from "@/lib/ratelimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const configured = isRedisConfigured;
  const ok = configured ? await redisPing() : false;
  return NextResponse.json(
    {
      configured,
      ok,
      backend: rateLimitBackend(),
    },
    { headers: { "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60" } }
  );
}
