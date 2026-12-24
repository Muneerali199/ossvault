import { mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import type { CliCatalog } from "./types.js";

const DEFAULT_API = "https://ossvault.xyz";
const CACHE_DIR = join(homedir(), ".ossvault");
const CACHE_FILE = join(CACHE_DIR, "catalog.json");
const FETCH_TIMEOUT_MS = 12000;

export type CatalogSource = "live" | "cache";

export interface CatalogResult {
  catalog: CliCatalog;
  source: CatalogSource;
}

export function apiBaseUrl(): string {
  const fromEnv = process.env.OSSVAULT_API_URL?.trim();
  return (fromEnv || DEFAULT_API).replace(/\/+$/, "");
}

function isCatalog(value: unknown): value is CliCatalog {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<CliCatalog>;
  return (
    Array.isArray(candidate.tools) &&
    Array.isArray(candidate.paid) &&
    Array.isArray(candidate.presets)
  );
}

async function readCache(): Promise<CliCatalog | null> {
  try {
    const raw = await readFile(CACHE_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return isCatalog(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function writeCache(catalog: CliCatalog): Promise<void> {
  try {
    await mkdir(CACHE_DIR, { recursive: true });
    await writeFile(CACHE_FILE, JSON.stringify(catalog), "utf8");
  } catch {
    // Cache is best-effort only.
  }
}

export async function loadCatalog(options: {
  offline?: boolean;
  refresh?: boolean;
} = {}): Promise<CatalogResult> {
  const { offline = false, refresh = false } = options;
  const cached = !refresh || offline ? await readCache() : null;

  if (offline) {
    if (cached) return { catalog: cached, source: "cache" };
    throw new Error(
      "No cached catalog found. Run once without --offline to download it."
    );
  }

  const url = `${apiBaseUrl()}/api/cli/catalog`;
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const parsed: unknown = await response.json();
    if (!isCatalog(parsed)) {
      throw new Error("Catalog response has an unexpected shape.");
    }
    await writeCache(parsed);
    return { catalog: parsed, source: "live" };
  } catch (err) {
    const fallback = cached ?? (await readCache());
    if (fallback) return { catalog: fallback, source: "cache" };
    const reason = err instanceof Error ? err.message : String(err);
    throw new Error(
      `Could not load the OssVault catalog from ${url} (${reason}). Check your internet connection and try again.`
    );
  }
}
