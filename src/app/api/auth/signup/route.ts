import { NextResponse } from "next/server";
import { isDatabaseConfigured, sql } from "@/lib/db";
import {
  createSession,
  getClientIp,
  hashPassword,
  tooManyResponse,
} from "@/lib/auth-server";
import { checkRateLimit } from "@/lib/ratelimit";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  if (!isDatabaseConfigured || !sql) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  let body: { name?: string; email?: string; password?: string } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();
  const password = body.password ?? "";

  if (name.length < 2 || name.length > 60) {
    return NextResponse.json(
      { error: "Tell us your name (2 to 60 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 }
    );
  }
  if (password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters." },
      { status: 400 }
    );
  }

  const ip = getClientIp(req);
  const [accountLimit, ipLimit] = await Promise.all([
    checkRateLimit("signup_attempt", `${ip}:${email}`),
    checkRateLimit("signup_ip", ip),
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
    const existing = (await sql`
      SELECT id FROM zb_users WHERE email = ${email} LIMIT 1
    `) as Array<{ id: string }>;
    if (existing.length > 0) {
      return NextResponse.json(
        { error: "Account already exists. Sign in instead." },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const rows = (await sql`
      INSERT INTO zb_users (name, email, password_hash)
      VALUES (${name}, ${email}, ${passwordHash})
      RETURNING id, name, email
    `) as Array<{ id: string; name: string; email: string }>;

    const user = rows[0];
    await createSession(user.id);
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error("[auth/signup] error:", error);
    return NextResponse.json(
      { error: "Could not create your account right now. Try again." },
      { status: 500 }
    );
  }
}
