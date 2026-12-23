import type { Metadata } from "next";
import { AiToolsPage } from "@/components/AiToolsPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE = "Free AI Tools — Local LLMs, Agents, Image & Voice";
const DESCRIPTION =
  "Open-source AI tools you can run on your laptop or self-host. No API fees, no monthly bills. Setup steps and hardware match for every tool.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/ai-tools",
  keywords: [
    "free AI tools",
    "open source AI tools",
    "local LLM tools",
    "self-hosted AI",
    "free AI alternatives",
    "local RAG tools",
    "open source AI agents",
  ],
  imageTitle: "Free AI tools — local, self-hosted, no API fees",
  imageSubtitle:
    "Open-source local LLMs, coding agents, image and voice tools with setup steps and hardware match.",
  imageTag: "Free AI",
});

export default function Page() {
  const pageUrl = absoluteUrl("/ai-tools");
  return (
    <>
      <JsonLd
        data={buildGraph([
          {
            "@type": "CollectionPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: TITLE,
            description: DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#webapp` },
            breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            inLanguage: "en",
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Free AI tools", path: "/ai-tools" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <AiToolsPage />
    </>
  );
}
