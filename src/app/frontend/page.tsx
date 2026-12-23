import type { Metadata } from "next";
import { FrontendPage } from "@/components/FrontendPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "Frontend Development Roadmap — 7 Free Playlists from HTML to Next.js";
const DESCRIPTION =
  "Free frontend development roadmap: HTML, CSS, JavaScript, hands-on projects, React, Next.js App Router, SEO and deployment. 7 hand-picked YouTube playlists, 5 phases, 19 free resources, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/frontend",
  keywords: [
    "frontend developer roadmap",
    "free frontend course",
    "learn frontend development free",
    "HTML CSS JavaScript roadmap",
    "React Next.js free course",
    "free frontend playlists",
  ],
  imageTitle: "Frontend Development Roadmap",
  imageSubtitle:
    "7 free playlists, 5 phases, 19 free resources — from HTML and CSS to React, Next.js App Router, SEO and deployment.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/frontend");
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
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Next.js App Router",
              "SEO",
              "Deployment",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Frontend roadmap", path: "/frontend" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <FrontendPage />
    </>
  );
}
