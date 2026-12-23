import type { Metadata } from "next";
import { AiAgentsPage } from "@/components/AiAgentsPage";
import { JsonLd } from "@/components/JsonLd";
import { AI_AGENTS_PILLARS } from "@/data/ai-agents-roadmap";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "AI Agents Roadmap — 7 Free Playlists from LLM Tool Calling & RAG to MCP, LangGraph & Production Reliability";
const DESCRIPTION =
  "Free AI agents roadmap: LLM tool calling and structured outputs, RAG and vector pipelines, MCP servers and clients, LangGraph stateful agents, multi-agent orchestration with AutoGen and CrewAI, end-to-end builds in Hindi, and production evals, guardrails and tracing. 7 playlists, 7 phases, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/ai-agents",
  keywords: [
    "AI agents roadmap",
    "agentic AI roadmap",
    "free AI agents course",
    "function calling tutorial",
    "RAG playlist",
    "MCP course",
    "LangGraph tutorial",
    "multi-agent systems",
    "AI agents in Hindi",
    "evals and guardrails",
  ],
  imageTitle: "AI Agents — Build. Ship.",
  imageSubtitle:
    "7 free playlists, 7 phases: tool calling, RAG, MCP, LangGraph, multi-agent, end-to-end builds and production reliability.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/ai-agents");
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
              "Tokenization, context limits, function calling and deterministic schemas",
              "Chunking, hybrid search, reranking and hallucination reduction for RAG",
              "Custom MCP servers, clients and auth boundaries",
              "LangGraph state machines, checkpoints, retries and human-in-the-loop",
              "Multi-agent orchestration with AutoGen and CrewAI",
              "End-to-end agent builds with memory and real-world debugging",
              "Evals, guardrails, tracing, cost caps and failure recovery",
            ],
            numberOfItems: AI_AGENTS_PILLARS.length,
            provider: { "@id": `${SITE_URL}/#organization` },
            hasPart: { "@id": playlistListId },
          },
          {
            "@type": "ItemList",
            "@id": playlistListId,
            name: "Top 7 AI Agents playlists",
            numberOfItems: AI_AGENTS_PILLARS.length,
            itemListElement: AI_AGENTS_PILLARS.map((pillar, index) => ({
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
              { name: "AI Agents roadmap", path: "/ai-agents" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <AiAgentsPage />
    </>
  );
}
