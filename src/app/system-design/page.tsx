import type { Metadata } from "next";
import { SystemDesignPage } from "@/components/SystemDesignPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "System Design Roadmap — 7 Free Playlists, One-Shot Course & Interview Guide";
const DESCRIPTION =
  "Free system design roadmap: 7 hand-picked YouTube playlists from Gaurav Sen, ByteByteGo, Concept && Coding, Coder Army, Piyush Garg, Arpit Bhayani and Keerti Purswani, plus freeCodeCamp one-shot course and roadmap.sh interactive path. 6 phases, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/system-design",
  keywords: [
    "system design roadmap",
    "free system design course",
    "system design interview prep",
    "HLD playlist",
    "system design playlist Hindi",
    "Gaurav Sen system design playlist",
    "ByteByteGo system design fundamentals",
    "roadmap.sh system design",
    "freeCodeCamp system design course",
  ],
  imageTitle: "System Design Roadmap — Step by Step",
  imageSubtitle:
    "7 free playlists, 1 one-shot course, 6 phases and the interactive roadmap.sh path.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/system-design");
  const resourceId = `${pageUrl}#learning-resource`;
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
              "System design fundamentals",
              "Scalability and load balancing",
              "Caching and CDNs",
              "SQL vs NoSQL",
              "Consistent hashing and sharding",
              "Message queues and streaming",
              "Microservices and distributed systems",
              "System design interview reasoning",
              "High-level design case studies",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "System design roadmap", path: "/system-design" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <SystemDesignPage />
    </>
  );
}
