#!/usr/bin/env node
/**
 * OssVault data quality gate.
 *
 * Catches the mistakes that erode trust in a tool directory:
 *   - duplicate slugs (a tool silently disappearing from the count)
 *   - missing required fields
 *   - Docker snippets whose service name / host port / volumes don't line up
 *   - duplicate container or service names across tools (compose would fail)
 *
 * Run with: npm run validate:data  (also runs before every build)
 */
import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve(process.cwd(), "src/data");
const files = fs
  .readdirSync(DATA_DIR)
  .filter((f) => f.startsWith("oss-") && f.endsWith(".ts"));

const VALID_CATEGORIES = new Set([
  "AI",
  "Agents & Code",
  "DevTools",
  "Database",
  "Cloud",
  "Monitoring",
  "CI/CD & Git",
  "Security & VPN",
  "Automation",
  "Testing",
  "Analytics",
  "Productivity",
  "CMS & Docs",
  "Email & Comms",
  "Video & Audio",
  "Design & 3D",
  "Commerce & Billing",
  "Backup & Sync",
  "Daily Life",
]);
const VALID_TIERS = new Set(["true-oss", "copyleft", "source-available"]);
const VALID_RAM = new Set([4, 8, 16, 32]);

function unescapeTemplate(s) {
  return s
    .replace(/\\n/g, "\n")
    .replace(/\\t/g, "\t")
    .replace(/\\`/g, "`")
    .replace(/\\\$/g, "$")
    .replace(/\\\\/g, "\\");
}

function extractString(block, field) {
  const m = block.match(new RegExp(`${field}:\\s*"((?:[^"\\\\]|\\\\.)*)"`));
  return m ? m[1] : undefined;
}

function extractNumber(block, field) {
  const m = block.match(new RegExp(`${field}:\\s*(\\d+)`));
  return m ? Number(m[1]) : undefined;
}

const errors = [];
const warnings = [];
const tools = [];

for (const file of files) {
  const src = fs.readFileSync(path.join(DATA_DIR, file), "utf8");
  const parts = src.split(/\n  \{\n    slug: "/).slice(1);
  for (const block of parts) {
    const slug = block.match(/^([^"]+)"/)?.[1];
    if (!slug) continue;

    let snippet;
    const tm = block.match(/dockerServiceSnippet: `([\s\S]*?)`,/);
    if (tm) snippet = unescapeTemplate(tm[1]);
    else {
      const qm = block.match(/dockerServiceSnippet: "((?:[^"\\]|\\.)*)"/);
      if (qm) snippet = unescapeTemplate(qm[1]);
    }

    tools.push({
      file,
      slug,
      name: extractString(block, "name"),
      tagline: extractString(block, "tagline"),
      category: extractString(block, "category"),
      licenseTier: extractString(block, "licenseTier"),
      githubUrl: extractString(block, "githubUrl"),
      installCommand: extractString(block, "installCommand"),
      minRamGb: extractNumber(block, "minRamGb"),
      storageGb: extractNumber(block, "storageGb"),
      dockerServiceName: extractString(block, "dockerServiceName"),
      dockerPort: extractNumber(block, "dockerPort"),
      snippet,
      hasSteps: /englishSetupSteps:\s*\[/.test(block),
    });
  }
}

// 1. Required fields + valid enums
for (const t of tools) {
  for (const field of [
    "name",
    "tagline",
    "category",
    "licenseTier",
    "githubUrl",
    "installCommand",
  ]) {
    if (!t[field]) errors.push(`${t.file} · ${t.slug}: missing ${field}`);
  }
  if (t.category && !VALID_CATEGORIES.has(t.category))
    errors.push(`${t.file} · ${t.slug}: invalid category "${t.category}"`);
  if (t.licenseTier && !VALID_TIERS.has(t.licenseTier))
    errors.push(`${t.file} · ${t.slug}: invalid licenseTier "${t.licenseTier}"`);
  if (!VALID_RAM.has(t.minRamGb))
    errors.push(`${t.file} · ${t.slug}: minRamGb must be 4/8/16/32 (got ${t.minRamGb})`);
  if (!t.hasSteps) errors.push(`${t.file} · ${t.slug}: missing englishSetupSteps`);
  if (t.githubUrl && !/^https:\/\/(github\.com|gitlab\.com|codeberg\.org|gitea\.com|cgit\.)\S+/.test(t.githubUrl))
    errors.push(`${t.file} · ${t.slug}: suspicious repo URL "${t.githubUrl}"`);
}

// 2. Unique slugs
const seenSlugs = new Map();
for (const t of tools) {
  if (seenSlugs.has(t.slug)) {
    errors.push(
      `duplicate slug "${t.slug}": ${seenSlugs.get(t.slug)} and ${t.file}`
    );
  } else seenSlugs.set(t.slug, t.file);
}

// 2b. Unique display names (case-insensitive)
const seenNames = new Map();
for (const t of tools) {
  const key = (t.name || "").trim().toLowerCase();
  if (!key) continue;
  if (seenNames.has(key)) {
    errors.push(
      `duplicate name "${t.name}": ${seenNames.get(key)} and ${t.slug}`
    );
  } else seenNames.set(key, t.slug);
}

// 3. Docker snippet checks
const containers = new Map();
const serviceNames = new Map();

for (const t of tools) {
  if (!t.snippet) {
    if (t.dockerServiceName || t.dockerPort) {
      errors.push(`${t.slug}: dockerServiceName/Port set without dockerServiceSnippet`);
    }
    continue;
  }
  const sn = t.snippet;

  if (!/^\s{2}[a-z0-9][a-z0-9-]*:\s*$/m.test(sn))
    errors.push(`${t.slug}: snippet has no indented service key`);

  if (t.dockerServiceName && !new RegExp(`^  ${t.dockerServiceName}:\\s*$`, "m").test(sn))
    errors.push(`${t.slug}: dockerServiceName "${t.dockerServiceName}" not found as a service key`);

  const hostPorts = [...sn.matchAll(/^[ \t]*-[ \t]*"?(\d+):(\d+)(?:\/[a-z]+)?"?[ \t]*$/gm)].map(
    (m) => Number(m[1])
  );
  if (t.dockerPort && !hostPorts.includes(t.dockerPort))
    errors.push(
      `${t.slug}: dockerPort ${t.dockerPort} is not mapped in snippet host ports [${hostPorts.join(", ")}]`
    );

  for (const m of sn.matchAll(/container_name:\s*(\S+)/g)) {
    const c = m[1];
    if (containers.has(c))
      errors.push(`${t.slug}: duplicate container_name ${c} (also ${containers.get(c)})`);
    else containers.set(c, t.slug);
  }
  for (const m of sn.matchAll(/^  ([a-z0-9][a-z0-9-]*):\s*$/gm)) {
    const svc = m[1];
    if (serviceNames.has(svc))
      errors.push(`${t.slug}: duplicate service name "${svc}" (also ${serviceNames.get(svc)})`);
    else serviceNames.set(svc, t.slug);
  }

  // No real secrets accidentally committed as values
  if (/sk-[A-Za-z0-9]{16,}|ghp_[A-Za-z0-9]{20,}/.test(sn))
    errors.push(`${t.slug}: looks like a real secret inside dockerServiceSnippet`);
}

const uniqueCount = new Set(tools.map((t) => t.slug)).size;
console.log(
  `[validate-data] ${tools.length} entries · ${uniqueCount} unique tools · ${tools.filter((t) => t.snippet).length} Docker snippets`
);

if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings) console.log("  ⚠ " + w);
}
if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error("  ✗ " + e);
  process.exit(1);
}
console.log("[validate-data] all checks passed ✅");
