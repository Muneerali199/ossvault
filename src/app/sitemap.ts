import type { MetadataRoute } from "next";

const BASE = "https://ossvault.xyz";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${BASE}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/learn`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/frontend`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/backend`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ui-ux`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/ai-tools`, lastModified, changeFrequency: "weekly", priority: 0.8 },
  ];
}
