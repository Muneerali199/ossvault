import type { Metadata } from "next";
import { AiAutomationPage } from "@/components/AiAutomationPage";
import { JsonLd } from "@/components/JsonLd";
import { AI_AUTOMATION_PILLARS } from "@/data/ai-automation-roadmap";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "AI Automation Roadmap — 7 Free Playlists from Zapier & Make to n8n, MCP & LangGraph";
const DESCRIPTION =
  "Free AI automation roadmap: triggers, webhooks and APIs, Make.com visual builders, self-hosted n8n, client-ready automation workflows, MCP tool connections, LangGraph agents and production agentic architecture. 7 playlists, 7 phases, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/ai-automation",
  keywords: [
    "AI automation roadmap",
    "free n8n course",
    "free Make.com course",
    "Zapier tutorial",
    "learn AI automation free",
    "MCP course",
    "Model Context Protocol tutorial",
    "LangGraph course",
    "AI agent system design",
  ],
  imageTitle: "AI Automation — Build. Ship. Earn.",
  imageSubtitle:
    "7 free playlists, 7 phases: triggers and webhooks, Make.com, n8n, client workflows, MCP, LangGraph and production agents.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/ai-automation");
  const resourceId = `${pageUrl}#learning-resource`;
  const playlistListId = `${pageUrl}#playlists`;

  return (
    <>
      <JsonLd
        data={buildGraph([
          {
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: TITLE,
            description: DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#webapp` },
            mainEntity: { "@id": resourceId },
            breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            inLanguage: "en",
          },
          {
            "@type": "LearningResource",
            "@id": resourceId,
            name: TITLE,
            description: DESCRIPTION,
            url: pageUrl,
            learningResourceType: "Roadmap",
            educationalLevel: "Beginner to advanced",
            isAccessibleForFree: true,
            inLanguage: "en",
            teaches: [
              "Automation triggers and webhooks",
              "JSON mapping and APIs",
              "Make.com scenarios, routers and error handling",
              "n8n self-hosted workflows",
              "Client-ready AI automation",
              "Model Context Protocol (MCP)",
              "LangGraph stateful agents",
              "Guardrails, evals and latency control",
            ],
            numberOfItems: AI_AUTOMATION_PILLARS.length,
            provider: { "@id": `${SITE_URL}/#organization` },
            hasPart: { "@id": playlistListId },
          },
          {
            "@type": "ItemList",
            "@id": playlistListId,
            name: "Top 7 AI automation playlists",
            numberOfItems: AI_AUTOMATION_PILLARS.length,
            itemListElement: AI_AUTOMATION_PILLARS.map((pillar, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: pillar.url,
              name: pillar.playlistTitle,
            })),
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Learn", path: "/learn" },
              { name: "AI Automation roadmap", path: "/ai-automation" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <AiAutomationPage />
    </>
  );
}
