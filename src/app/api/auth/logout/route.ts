import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth-server";

export const runtime = "nodejs";

export async function POST() {
  try {
    await destroySession();
  } catch (error) {
    console.error("[auth/logout] error:", error);
  }
  return NextResponse.json({ ok: true });
}
