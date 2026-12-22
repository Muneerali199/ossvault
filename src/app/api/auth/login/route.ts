import { NextResponse } from "next/server";
import { isDatabaseConfigured, sql } from "@/lib/db";
import {
  createSession,
  getClientIp,
  tooManyResponse,
  verifyPassword,
} from "@/lib/auth-server";
import { checkRateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!isDatabaseConfigured || !sql) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  let body: { email?: string; password?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  const password = body.password ?? "";
  if (!email || !password) {
    return NextResponse.json(
      { error: "Enter your email and password." },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  const [accountLimit, ipLimit] = await Promise.all([
    checkRateLimit("auth_attempt", `${ip}:${email}`),
    checkRateLimit("auth_ip", ip),
  ]);
  const limited = !accountLimit.success
    ? accountLimit
    : !ipLimit.success
      ? ipLimit
      : null;
  if (limited) {
    const { error, retryAfter } = tooManyResponse(limited.reset);
    return NextResponse.json(
      { error },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  try {
    const rows = (await sql`
      SELECT id, name, email, password_hash
      FROM zb_users
      WHERE email = ${email}
      LIMIT 1
    `) as Array<{
      id: string;
      name: string;
      email: string;
      password_hash: string;
    }>;

    const existing = rows[0];
    if (!existing || !(await verifyPassword(password, existing.password_hash))) {
      return NextResponse.json(
        { error: "Wrong email or password. Try again." },
        { status: 401 }
      );
    }

    await createSession(existing.id);
    return NextResponse.json({
      user: { id: existing.id, name: existing.name, email: existing.email },
    });
  } catch (error) {
    console.error("[auth/login] error:", error);
    return NextResponse.json(
      { error: "Could not sign you in right now. Try again." },
      { status: 500 }
    );
  }
}
