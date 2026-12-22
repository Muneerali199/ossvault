import type { CommunityProject } from "@/types/project";

export const PROJECTS_STORAGE_KEY = "zerobill_projects_v1";

export const SEED_PROJECTS: CommunityProject[] = [
  {
    id: "seed-zerobill",
    title: "ZeroBill.dev",
    tagline:
      "Finds free open-source swaps for paid developer tools, then exports your whole stack as one docker-compose file.",
    repoUrl: "https://github.com/Muneerali199",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    authorName: "Muneer Ali",
    ownerId: "seed",
    createdAt: "2026-12-21T10:00:00.000Z",
    featured: true,
  },
];

export function loadLocalProjects(): CommunityProject[] {
  if (typeof window === "undefined") return SEED_PROJECTS;
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return SEED_PROJECTS;
    const parsed = JSON.parse(raw) as CommunityProject[];
    if (!Array.isArray(parsed)) return SEED_PROJECTS;
    return parsed;
  } catch {
    return SEED_PROJECTS;
  }
}

export function saveLocalProjects(projects: CommunityProject[]) {
  try {
    window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // storage blocked
  }
}

export function normalizeUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const url = new URL(candidate);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseStackInput(value: string): string[] {
  const seen = new Set<string>();
  const tags: string[] = [];
  for (const raw of value.split(",")) {
    const tag = raw.trim().slice(0, 24);
    if (!tag) continue;
    const key = tag.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
    if (tags.length >= 6) break;
  }
  return tags;
}
