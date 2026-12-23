import type { MetadataRoute } from "next";

const BASE = "https://ossvault.xyz";
const DISALLOW = ["/api/", "/unsubscribe"];

const AI_SEARCH_AND_ASSISTANT_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "Bingbot",
  "Amazonbot",
  "meta-externalagent",
  "facebookexternalhit",
  "cohere-ai",
  "MistralAI-User",
  "DuckAssistBot",
  "YouBot",
  "BraveBot",
  "YandexBot",
  "Bytespider",
  "PetalBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW,
      },
      ...AI_SEARCH_AND_ASSISTANT_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: DISALLOW,
      })),
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
