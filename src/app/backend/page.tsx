import type { Metadata } from "next";
import { BackendPage } from "@/components/BackendPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "Backend Roadmap — 7 Free Playlists from Zero to Production";
const DESCRIPTION =
  "Free backend developer roadmap: HTTP, DNS, auth and queues first principles, Node.js + Express + MongoDB, Java backend alternative, production clone with Kafka, Redis, Docker and Razorpay, system design and 50 interview concepts. 7 playlists, 6 phases, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/backend",
  keywords: [
    "backend developer roadmap",
    "free backend course",
    "learn backend development free",
    "Node.js Express MongoDB roadmap",
    "system design roadmap",
    "backend interview concepts",
  ],
  imageTitle: "Backend Roadmap — Zero to Production",
  imageSubtitle:
    "7 free playlists, 6 phases: Node.js, Express, MongoDB, Kafka, Redis, Docker, Razorpay, system design and 50 interview concepts.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/backend");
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
              "HTTP and DNS",
              "Authentication",
              "Queues",
              "Node.js",
              "Express",
              "MongoDB",
              "Kafka",
              "Redis",
              "Docker",
              "System design",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Backend roadmap", path: "/backend" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <BackendPage />
    </>
  );
}
