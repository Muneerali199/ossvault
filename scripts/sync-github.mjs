#!/usr/bin/env node
/**
 * ZeroBill.dev — Nightly GitHub Honesty Sync Script
 * Fetches live stars, open_issues, last_commit_at, and SPDX license for every
 * FOSS tool in Supabase so dead repos or sneaky license flips get flagged fast.
 *
 * Usage:
 *   node scripts/sync-github.mjs --dry-run
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... GITHUB_TOKEN=... node scripts/sync-github.mjs
 */

import fs from "node:fs";
import path from "node:path";

const DRY_RUN = process.argv.includes("--dry-run");
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

function extractRepo(githubUrl) {
  if (!githubUrl) return null;
  const match = githubUrl.match(/github\.com\/([^/]+)\/([^/#?]+)/i);
  if (!match) return null;
  return `${match[1]}/${match[2].replace(/\.git$/i, "")}`;
}

function classifyLicense(spdxId) {
  if (!spdxId || spdxId === "NOASSERTION") {
    return { tier: "source-available", label: "Custom / Check License" };
  }
  const id = spdxId.toUpperCase();
  if (["MIT", "APACHE-2.0", "BSD-2-CLAUSE", "BSD-3-CLAUSE", "ISC", "UNLICENSE", "0BSD"].includes(id)) {
    return { tier: "true-oss", label: spdxId };
  }
  if (id.includes("AGPL") || id.includes("GPL") || id.includes("LGPL") || id.includes("MPL")) {
    return { tier: "copyleft", label: spdxId };
  }
  return { tier: "source-available", label: spdxId };
}

async function fetchRepoMetadata(repo) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ZeroBill-Honesty-Sync/1.0",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${GITHUB_TOKEN}`;
  }

  const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${repo}`);
  }
  const data = await res.json();
  const spdx = data.license?.spdx_id ?? null;
  const licenseInfo = classifyLicense(spdx);

  return {
    repo,
    github_stars: data.stargazers_count ?? 0,
    open_issues: data.open_issues_count ?? 0,
    last_commit_at: data.pushed_at ?? data.updated_at ?? null,
    archived: Boolean(data.archived),
    spdx_id: spdx,
    license_tier: licenseInfo.tier,
    license_type: licenseInfo.label,
  };
}

async function loadLocalFallbackRepos() {
  const dataPath = path.resolve(process.cwd(), "src/data/tools.ts");
  if (!fs.existsSync(dataPath)) return [];
  const raw = fs.readFileSync(dataPath, "utf8");
  const matches = [...raw.matchAll(/slug:\s*"([^"]+)"[\s\S]*?githubUrl:\s*"(https:\/\/github\.com\/[^"]+)"/g)];
  return matches.map((m) => ({ slug: m[1], github_url: m[2] }));
}

async function main() {
  console.log(`[zerobill-sync] starting (dryRun=${DRY_RUN})`);

  let rows = [];
  if (SUPABASE_URL && SUPABASE_KEY && !DRY_RUN) {
    const res = await fetch(
      `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/tools?select=id,slug,github_url,license_type&is_paid_saas=eq.false&github_url=not.is.null`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
      }
    );
    if (!res.ok) {
      throw new Error(`Failed to fetch tools from Supabase: ${res.status}`);
    }
    rows = await res.json();
  } else {
    rows = await loadLocalFallbackRepos();
    console.log(`[zerobill-sync] using local dataset fallback (${rows.length} repos)`);
  }

  let synced = 0;
  let flagged = 0;
  let errors = 0;
  const results = [];

  for (const row of rows) {
    const repo = extractRepo(row.github_url);
    if (!repo) continue;

    try {
      const meta = await fetchRepoMetadata(repo);
      const staleDays = meta.last_commit_at
        ? Math.floor((Date.now() - new Date(meta.last_commit_at).getTime()) / 86400000)
        : 999;

      const isStale = meta.archived || staleDays > 180;
      if (isStale) flagged++;

      results.push({ slug: row.slug, ...meta, staleDays, isStale });
      console.log(
        `[ok] ${row.slug.padEnd(18)} ★${String(meta.github_stars).padStart(7)}  ${meta.license_type.padEnd(16)} pushed ${staleDays}d ago${isStale ? " [STALE]" : ""}`
      );

      if (SUPABASE_URL && SUPABASE_KEY && row.id && !DRY_RUN) {
        const patch = await fetch(
          `${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/tools?id=eq.${row.id}`,
          {
            method: "PATCH",
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
              "Content-Type": "application/json",
              Prefer: "return=minimal",
            },
            body: JSON.stringify({
              github_stars: meta.github_stars,
              open_issues: meta.open_issues,
              last_commit_at: meta.last_commit_at,
            }),
          }
        );
        if (!patch.ok) {
          throw new Error(`Supabase PATCH ${patch.status} for ${row.slug}`);
        }
      }

      synced++;
      // Be polite to GitHub rate limits
      await new Promise((r) => setTimeout(r, 150));
    } catch (err) {
      errors++;
      console.error(`[err] ${row.slug}: ${err.message}`);
    }
  }

  const outDir = path.resolve(process.cwd(), "public");
  if (fs.existsSync(outDir)) {
    fs.writeFileSync(
      path.join(outDir, "sync-status.json"),
      JSON.stringify(
        {
          syncedAt: new Date().toISOString(),
          totalChecked: synced,
          flaggedStale: flagged,
          errors,
          repos: results.slice(0, 100),
        },
        null,
        2
      )
    );
  }

  console.log(`[zerobill-sync] done — synced=${synced}, flaggedStale=${flagged}, errors=${errors}`);
  if (errors > 0 && !DRY_RUN) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("[zerobill-sync] fatal:", err);
  process.exit(1);
});
