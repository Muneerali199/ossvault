import { createHmac, timingSafeEqual } from "node:crypto";
import { redis } from "@/lib/redis";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SUPPRESSION_KEY = "ossvault:unsubscribed";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type UnsubscribePayload = {
  e: string;
  c?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function verifyToken(
  token: string | null
): { email: string; campaign?: string } | null {
  const secret = process.env.UNSUBSCRIBE_SECRET;
  if (!secret || !token) return null;

  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadPart, signaturePart] = parts;
  if (!payloadPart || !signaturePart) return null;

  const expected = createHmac("sha256", secret).update(payloadPart).digest();
  let provided: Buffer;
  try {
    provided = Buffer.from(signaturePart, "base64url");
  } catch {
    return null;
  }
  if (
    provided.length !== expected.length ||
    !timingSafeEqual(provided, expected)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(payloadPart, "base64url").toString("utf8")
    ) as UnsubscribePayload;
    if (!payload || typeof payload.e !== "string") return null;
    const email = payload.e.trim().toLowerCase();
    if (email.length > 320 || !EMAIL_RE.test(email)) return null;
    return {
      email,
      campaign:
        typeof payload.c === "string" && payload.c.length <= 80
          ? payload.c
          : undefined,
    };
  } catch {
    return null;
  }
}

async function recordUnsubscribe(email: string, campaign?: string) {
  if (!redis) throw new Error("Redis is not configured");
  await redis.sadd(SUPPRESSION_KEY, email);
  if (campaign) {
    await redis.sadd(`${SUPPRESSION_KEY}:${campaign}`, email);
  }
}

function renderPage(title: string, heading: string, body: string) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex,nofollow" />
<title>${escapeHtml(title)} · OssVault</title>
</head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#0a0a0b;color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <main style="width:100%;max-width:520px;background:#131316;border:1px solid #26262c;border-radius:18px;padding:36px 28px;text-align:center;box-sizing:border-box;">
    <div style="display:inline-block;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#ffd60a;border:1px solid rgba(255,214,10,0.35);background:rgba(255,214,10,0.08);padding:6px 12px;border-radius:999px;">OssVault</div>
    <h1 style="margin:22px 0 12px;font-size:26px;line-height:1.2;font-weight:800;color:#ffffff;">${escapeHtml(heading)}</h1>
    ${body}
    <a href="https://ossvault.xyz" style="display:inline-block;margin-top:24px;background:#ffd60a;color:#0a0a0b;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:10px;font-size:14px;">Back to OssVault</a>
    <p style="margin:20px 0 0;font-size:12px;line-height:1.6;color:#71717a;">OssVault · 408 free open-source tools · Made in India</p>
  </main>
</body>
</html>`;
}

function htmlResponse(html: string, status: number) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

const invalidPage = renderPage(
  "Invalid unsubscribe link",
  "This link isn't valid.",
  `<p style="margin:0;font-size:15px;line-height:1.65;color:#a1a1aa;">The unsubscribe link is incomplete or has expired. If you keep getting emails you don't want, reply to any OssVault email and we'll remove you by hand.</p>`
);

const errorPage = renderPage(
  "Couldn't unsubscribe",
  "Couldn't process that right now.",
  `<p style="margin:0;font-size:15px;line-height:1.65;color:#a1a1aa;">Please try the link again in a minute. If it still doesn't work, reply to the email and we'll remove you by hand.</p>`
);

const successPage = (email: string) =>
  renderPage(
    "Unsubscribed",
    "You're unsubscribed.",
    `<p style="margin:0 0 12px;font-size:15px;line-height:1.65;color:#a1a1aa;">We've removed this address from OssVault launch emails. You won't receive any more messages from this campaign.</p>
     <p style="margin:0;display:inline-block;max-width:100%;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;color:#d4d4d8;background:#1c1c21;border-radius:8px;padding:8px 10px;word-break:break-all;">${escapeHtml(email)}</p>
     <p style="margin:14px 0 0;font-size:13px;line-height:1.6;color:#71717a;">Changed your mind? OssVault is free forever — just visit the site anytime.</p>`
  );

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const verified = verifyToken(token);
  if (!verified) return htmlResponse(invalidPage, 400);

  try {
    await recordUnsubscribe(verified.email, verified.campaign);
  } catch {
    return htmlResponse(errorPage, 500);
  }

  return htmlResponse(successPage(verified.email), 200);
}

export async function POST(request: Request) {
  const token = new URL(request.url).searchParams.get("token");
  const verified = verifyToken(token);
  if (!verified) {
    return new Response("Invalid unsubscribe link", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  try {
    await recordUnsubscribe(verified.email, verified.campaign);
  } catch {
    return new Response("Could not process unsubscribe right now", {
      status: 500,
      headers: { "Cache-Control": "no-store" },
    });
  }

  return new Response(null, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
