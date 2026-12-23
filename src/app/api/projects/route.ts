import { NextResponse } from "next/server";
import { isDatabaseConfigured, sql } from "@/lib/db";
import {
  getClientIp,
  getCurrentUser,
  tooManyResponse,
} from "@/lib/auth-server";
import { checkRateLimit } from "@/lib/ratelimit";
import { normalizeUrl } from "@/lib/projects";
import { redis } from "@/lib/redis";
import type { CommunityProject } from "@/types/project";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ProjectRow {
  id: string;
  title: string;
  tagline: string;
  repo_url: string | null;
  live_url: string | null;
  stack: string[] | null;
  author_name: string;
  owner_id: string | null;
  featured: boolean | null;
  created_at: string | Date;
}

const SELECT_COLUMNS =
  "id, title, tagline, repo_url, live_url, stack, author_name, owner_id, featured, created_at";

function mapProject(row: ProjectRow): CommunityProject {
  return {
    id: row.id,
    title: row.title,
    tagline: row.tagline,
    repoUrl: row.repo_url ?? undefined,
    liveUrl: row.live_url ?? undefined,
    stack: Array.isArray(row.stack) ? row.stack : [],
    authorName: row.author_name,
    ownerId: row.owner_id ?? "seed",
    createdAt: new Date(row.created_at).toISOString(),
    featured: row.featured ? true : undefined,
  };
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Cache the public project feed in Upstash Redis so bursts of visitors do not
// hit Neon on every page load. Invalidated on publish/delete; if Neon is down
// the last cached feed is still served.
const PROJECTS_CACHE_KEY = "zb:cache:projects:v1";
const PROJECTS_CACHE_TTL_SECONDS = 45;

async function readProjectsCache(): Promise<CommunityProject[] | null> {
  if (!redis) return null;
  try {
    const cached = await redis.get<CommunityProject[]>(PROJECTS_CACHE_KEY);
    return Array.isArray(cached) ? cached : null;
  } catch {
    return null;
  }
}

async function writeProjectsCache(projects: CommunityProject[]) {
  if (!redis) return;
  try {
    await redis.set(PROJECTS_CACHE_KEY, projects, {
      ex: PROJECTS_CACHE_TTL_SECONDS,
    });
  } catch {
    // cache is best-effort
  }
}

async function invalidateProjectsCache() {
  if (!redis) return;
  try {
    await redis.del(PROJECTS_CACHE_KEY);
  } catch {
    // cache is best-effort
  }
}

const PROJECTS_CDN_CACHE =
  "public, s-maxage=45, stale-while-revalidate=300";

// Single-flight: when the cache is cold and many visitors arrive together,
// only one request asks Neon; the rest wait on the same promise.
let projectsInFlight: Promise<CommunityProject[]> | null = null;

async function loadProjectsFromDb(): Promise<CommunityProject[]> {
  if (!sql) return [];
  const rows = (await sql.query(
    `SELECT ${SELECT_COLUMNS} FROM zb_projects ORDER BY featured DESC NULLS LAST, created_at DESC LIMIT 100`
  )) as ProjectRow[];
  const projects = rows.map(mapProject);
  await writeProjectsCache(projects);
  return projects;
}

export async function GET() {
  if (!isDatabaseConfigured || !sql) {
    return NextResponse.json(
      { configured: false, projects: [] },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const cached = await readProjectsCache();
  if (cached) {
    return NextResponse.json(
      { configured: true, projects: cached },
      { headers: { "Cache-Control": PROJECTS_CDN_CACHE } }
    );
  }

  try {
    if (!projectsInFlight) {
      projectsInFlight = loadProjectsFromDb().finally(() => {
        projectsInFlight = null;
      });
    }
    const projects = await projectsInFlight;
    return NextResponse.json(
      { configured: true, projects },
      { headers: { "Cache-Control": PROJECTS_CDN_CACHE } }
    );
  } catch (error) {
    console.error("[projects GET] error:", error);
    return NextResponse.json(
      { configured: false, projects: [], error: "Database unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(req: Request) {
  if (!isDatabaseConfigured || !sql) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  let user;
  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("[projects POST] auth error:", error);
    return NextResponse.json({ error: "Auth unavailable." }, { status: 503 });
  }
  if (!user) {
    return NextResponse.json(
      { error: "Sign in first to add a project." },
      { status: 401 }
    );
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit("project_submit", `${ip}:${user.id}`);
  if (!rl.success) {
    const { error, retryAfter } = tooManyResponse(rl.reset);
    return NextResponse.json(
      { error },
      { status: 429, headers: { "Retry-After": String(retryAfter) } }
    );
  }

  let body: {
    title?: string;
    tagline?: string;
    repoUrl?: string;
    liveUrl?: string;
    stack?: unknown;
  } = {};
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const title = (body.title ?? "").trim();
  const tagline = (body.tagline ?? "").trim();
  if (title.length < 3 || title.length > 60) {
    return NextResponse.json(
      { error: "Project name must be 3 to 60 characters." },
      { status: 400 }
    );
  }
  if (tagline.length < 10 || tagline.length > 160) {
    return NextResponse.json(
      { error: "Pitch must be 10 to 160 characters." },
      { status: 400 }
    );
  }

  const rawRepo = (body.repoUrl ?? "").trim();
  const rawLive = (body.liveUrl ?? "").trim();
  const repoUrl = rawRepo ? normalizeUrl(rawRepo) : null;
  const liveUrl = rawLive ? normalizeUrl(rawLive) : null;
  if (rawRepo && !repoUrl) {
    return NextResponse.json(
      { error: "Repo URL looks invalid. Try github.com/you/repo." },
      { status: 400 }
    );
  }
  if (rawLive && !liveUrl) {
    return NextResponse.json(
      { error: "Live URL looks invalid. Try yoursite.vercel.app." },
      { status: 400 }
    );
  }
  if (!repoUrl && !liveUrl) {
    return NextResponse.json(
      { error: "Add at least one link: repo URL or live URL." },
      { status: 400 }
    );
  }

  const seen = new Set<string>();
  const stack: string[] = [];
  const rawStack = Array.isArray(body.stack) ? body.stack : [];
  for (const item of rawStack) {
    if (typeof item !== "string") continue;
    const tag = item.trim().slice(0, 24);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    stack.push(tag);
    if (stack.length >= 6) break;
  }

  try {
    const rows = (await sql`
      INSERT INTO zb_projects (title, tagline, repo_url, live_url, stack, author_name, owner_id)
      VALUES (${title}, ${tagline}, ${repoUrl}, ${liveUrl}, ${stack}, ${user.name}, ${user.id})
      RETURNING id, title, tagline, repo_url, live_url, stack, author_name, owner_id, featured, created_at
    `) as ProjectRow[];
    await invalidateProjectsCache();
    return NextResponse.json({ project: mapProject(rows[0]) }, { status: 201 });
  } catch (error) {
    console.error("[projects POST] error:", error);
    return NextResponse.json(
      { error: "Could not publish your project right now. Try again." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  if (!isDatabaseConfigured || !sql) {
    return NextResponse.json(
      { error: "Database is not configured." },
      { status: 503 }
    );
  }

  let user;
  try {
    user = await getCurrentUser();
  } catch (error) {
    console.error("[projects DELETE] auth error:", error);
    return NextResponse.json({ error: "Auth unavailable." }, { status: 503 });
  }
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!UUID_RE.test(id)) {
    return NextResponse.json({ error: "Invalid project id." }, { status: 400 });
  }

  try {
    const rows = (await sql`
      DELETE FROM zb_projects
      WHERE id = ${id} AND owner_id = ${user.id}
      RETURNING id
    `) as Array<{ id: string }>;
    if (rows.length === 0) {
      return NextResponse.json(
        { error: "Project not found or not yours." },
        { status: 404 }
      );
    }
    await invalidateProjectsCache();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[projects DELETE] error:", error);
    return NextResponse.json(
      { error: "Could not delete the project right now." },
      { status: 500 }
    );
  }
}
