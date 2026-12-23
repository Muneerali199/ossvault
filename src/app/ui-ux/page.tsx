import type { Metadata } from "next";
import { UiUxPage } from "@/components/UiUxPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "UI/UX Design Roadmap — 9 Free Playlists from Zero to Portfolio";
const DESCRIPTION =
  "Free UI/UX design roadmap: design theory, typography, Figma, Auto Layout, Framer motion and UX case studies. 9 hand-picked YouTube playlists, 5 phases, 23 free resources, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/ui-ux",
  keywords: [
    "UI UX roadmap",
    "free UI UX course",
    "learn UI UX design free",
    "Figma free course",
    "design portfolio roadmap",
    "free design playlists",
  ],
  imageTitle: "UI/UX Design Roadmap — Zero to Portfolio",
  imageSubtitle:
    "9 free playlists, 5 phases, 23 free resources: design theory, typography, Figma, Auto Layout, Framer Motion and UX case studies.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/ui-ux");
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
            educationalLevel: "Beginner to portfolio-ready",
            isAccessibleForFree: true,
            inLanguage: "en",
            teaches: [
              "UI design",
              "UX design",
              "Design theory",
              "Typography",
              "Figma",
              "Auto Layout",
              "Framer Motion",
              "UX case studies",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "UI/UX roadmap", path: "/ui-ux" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <UiUxPage />
    </>
  );
}
