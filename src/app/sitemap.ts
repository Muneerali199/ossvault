import type { MetadataRoute } from "next";
import { ALL_CATEGORIES, ALL_OSS_TOOLS, ALL_PAID_SAAS } from "@/data/tools";
import { alternativePath, categoryPath, toolPath } from "@/lib/catalog";

const BASE = "https://ossvault.xyz";

function safeDate(value: string, fallback: Date): Date {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? fallback : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/tools`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${BASE}/alternatives`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${BASE}/categories`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/learn`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/games`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/gsoc`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/frontend`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/backend`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/networking`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/system-design`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/oops`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/product-manager`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ai-automation`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ai-ml`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ai-agents`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ui-ux`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/git`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ai-tools`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = ALL_CATEGORIES.map((category) => ({
    url: `${BASE}${categoryPath(category)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const alternativeRoutes: MetadataRoute.Sitemap = ALL_PAID_SAAS.map((paid) => ({
    url: `${BASE}${alternativePath(paid.slug)}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const toolRoutes: MetadataRoute.Sitemap = ALL_OSS_TOOLS.map((tool) => ({
    url: `${BASE}${toolPath(tool.slug)}`,
    lastModified: safeDate(tool.lastCommitAt, now),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...categoryRoutes,
    ...alternativeRoutes,
    ...toolRoutes,
  ];
}
