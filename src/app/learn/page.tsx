import type { Metadata } from "next";
import { LearnPage } from "@/components/LearnPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE = "Free Courses, Roadmaps & Free AI Tools";
const DESCRIPTION =
  "Free courses for every skill, complete developer roadmaps, free AI tools and the open-source swap for every paid app. No signup, no paywall.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/learn",
  keywords: [
    "free courses",
    "free developer roadmaps",
    "learn to code free",
    "free AI tools",
    "open source alternatives",
    "free coding playlists",
  ],
  imageTitle: "Free courses, roadmaps and AI tools",
  imageSubtitle:
    "Developer roadmaps, hand-picked free playlists, free AI tools and open-source swaps for every paid app.",
  imageTag: "OssVault Learn",
});

export default function Page() {
  const pageUrl = absoluteUrl("/learn");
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
              { name: "Learn", path: "/learn" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <LearnPage />
    </>
  );
}
