import type { Metadata } from "next";
import { ProductManagerPage } from "@/components/ProductManagerPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "Product Manager Roadmap — How to Become a Product Manager in 2026";
const DESCRIPTION =
  "Free product manager roadmap: 6 hand-picked YouTube playlists from HelloPM, Stanford Online, Dianna Yau, Toluwaniyi Babalola, PM School by NextLeap and Technomanagers, plus an 18-week guide covering product sense, strategy, SQL, metrics, mock interviews and AI PM. ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/product-manager",
  keywords: [
    "product manager roadmap",
    "how to become a product manager",
    "free product management course",
    "product management playlist",
    "product sense interview prep",
    "product strategy interview",
    "SQL for product managers",
    "product metrics",
    "product manager mock interview",
    "AI product management course",
  ],
  imageTitle: "Product Manager Roadmap — Zero to Hired",
  imageSubtitle:
    "6 free playlists, 6 phases and an 18-week guide from foundations to AI PM.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/product-manager");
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
              "Product management fundamentals",
              "Product lifecycle and discovery",
              "Customer discovery and segmentation",
              "Product strategy and roadmapping",
              "Product sense interviews",
              "Prioritization and trade-offs",
              "SQL for product managers",
              "Product metrics and funnel analysis",
              "A/B testing and experimentation",
              "Product manager mock interviews",
              "AI product management",
              "PRDs, product teardowns and portfolio building",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Product manager roadmap", path: "/product-manager" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <ProductManagerPage />
    </>
  );
}
