import { CHINA_OSS_TOOLS } from "./oss-china";
import { GLOBAL_OSS_TOOLS } from "./oss-global";
import { AI_INFRA_OSS_TOOLS } from "./oss-ai-infra";
import { APPS_MEDIA_OSS_TOOLS } from "./oss-apps-media";
import { AI_FREE_TOOLS } from "./oss-ai-free";
import { OSS_MORE_TOOLS } from "./oss-more";
import { OSS_EXPANSION_TOOLS } from "./oss-expansion";
import { DAILY_LIFE_OSS_TOOLS } from "./oss-daily-life";
import { VIRAL_TRENDING_TOOLS } from "./oss-viral";
import { LATEST_DROPS_TOOLS } from "./oss-latest";
import { TRENDING_NOW_TOOLS } from "./oss-trending";
import { HIGH_TICKET_OSS_TOOLS } from "./oss-high-ticket";
import { ESSENTIALS_OSS_TOOLS } from "./oss-essentials";
import { FOUNDATIONS_OSS_TOOLS } from "./oss-foundations";
import { PAID_SAAS_TOOLS } from "./paid-saas";
import type { OssTool, PaidSaasTool, ToolCategory } from "@/types/tool";

export const ALL_PAID_SAAS: PaidSaasTool[] = PAID_SAAS_TOOLS;
export const HERO_PAID_SAAS: PaidSaasTool[] = PAID_SAAS_TOOLS.filter((t) => t.featuredInHero);

const RAW_OSS_TOOLS: OssTool[] = [
  ...CHINA_OSS_TOOLS,
  ...GLOBAL_OSS_TOOLS,
  ...AI_INFRA_OSS_TOOLS,
  ...APPS_MEDIA_OSS_TOOLS,
  ...AI_FREE_TOOLS,
  ...OSS_MORE_TOOLS,
  ...OSS_EXPANSION_TOOLS,
  ...DAILY_LIFE_OSS_TOOLS,
  ...VIRAL_TRENDING_TOOLS,
  ...LATEST_DROPS_TOOLS,
  ...TRENDING_NOW_TOOLS,
  ...HIGH_TICKET_OSS_TOOLS,
  ...ESSENTIALS_OSS_TOOLS,
  ...FOUNDATIONS_OSS_TOOLS,
];

export const ALL_OSS_TOOLS: OssTool[] = RAW_OSS_TOOLS.filter(
  (tool, index, arr) => arr.findIndex((t) => t.slug === tool.slug) === index
);

export const ALL_CATEGORIES: ToolCategory[] = [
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
];

export const CHINA_VAULT_COUNT = CHINA_OSS_TOOLS.length;
export const TRUE_OSS_COUNT = ALL_OSS_TOOLS.filter((t) => t.licenseTier === "true-oss").length;
export const EIGHT_GB_OK_COUNT = ALL_OSS_TOOLS.filter(
  (t) => !t.gpuRequired && t.minRamGb <= 8
).length;

export function getOssBySlug(slug: string): OssTool | undefined {
  return ALL_OSS_TOOLS.find((t) => t.slug === slug);
}

export function getAlternativesForPaid(paidSlug: string): OssTool[] {
  return ALL_OSS_TOOLS.filter((t) => t.replacesSlugs.includes(paidSlug));
}

export function getDefaultSwapForPaid(paid: PaidSaasTool): OssTool | undefined {
  return getOssBySlug(paid.defaultSwapSlug) ?? getAlternativesForPaid(paid.slug)[0];
}
