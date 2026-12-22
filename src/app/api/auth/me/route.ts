import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

export async function GET() {
  if (!isDatabaseConfigured) {
    return NextResponse.json(
      { configured: false, user: null },
      { headers: NO_STORE }
    );
  }
  try {
    const user = await getCurrentUser();
    return NextResponse.json(
      { configured: true, user },
      { headers: NO_STORE }
    );
  } catch (error) {
    console.error("[auth/me] error:", error);
    return NextResponse.json(
      { configured: false, user: null, error: "Database unavailable" },
      { status: 503, headers: NO_STORE }
    );
  }
}
