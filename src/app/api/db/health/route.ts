import { NextResponse } from "next/server";
import { dbPing, isDatabaseConfigured } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const configured = isDatabaseConfigured;
  const ok = configured ? await dbPing() : false;
  return NextResponse.json({ configured, ok, driver: "neon-http" });
}
