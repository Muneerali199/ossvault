import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  if (!isDatabaseConfigured) {
    return NextResponse.json({ configured: false, user: null });
  }
  try {
    const user = await getCurrentUser();
    return NextResponse.json({ configured: true, user });
  } catch (error) {
    console.error("[auth/me] error:", error);
    return NextResponse.json(
      { configured: false, user: null, error: "Database unavailable" },
      { status: 503 }
    );
  }
}
