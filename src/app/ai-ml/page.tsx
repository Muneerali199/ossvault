import type { Metadata } from "next";
import { AiMlPage } from "@/components/AiMlPage";
import { JsonLd } from "@/components/JsonLd";
import { AI_ML_PILLARS } from "@/data/ai-ml-roadmap";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "AI/ML Roadmap — 7 Free Playlists from Pandas & Math to Deep Learning, Transformers & MLOps";
const DESCRIPTION =
  "Free AI/ML roadmap: Pandas and NumPy data pipelines, linear algebra for ML, classical machine learning, PyTorch deep learning, Hugging Face transformers and fine-tuning, computer vision with OpenCV and YOLO, and MLOps deployment. 7 playlists, 7 phases, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/ai-ml",
  keywords: [
    "AI ML roadmap",
    "machine learning roadmap",
    "free Pandas course",
    "linear algebra for machine learning",
    "100 days of machine learning",
    "PyTorch tutorial",
    "Hugging Face course",
    "computer vision roadmap",
    "MLOps course",
  ],
  imageTitle: "AI / ML — Learn. Build. Deploy.",
  imageSubtitle:
    "7 free playlists, 7 phases: data pipelines, math for ML, classical ML, PyTorch, transformers, computer vision and MLOps.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/ai-ml");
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
              "Data cleaning, joins and exploratory analysis with Pandas and NumPy",
              "Linear algebra, calculus and probability for machine learning",
              "Regression, trees, SVMs, cross-validation and bias-variance",
              "PyTorch tensors, autograd, training loops and custom architectures",
              "Transformers, RAG, datasets, evals and fine-tuning",
              "OpenCV, CNNs, YOLO and detection pipelines",
              "MLOps versioning, CI/CD, drift tracking and production serving",
            ],
            numberOfItems: AI_ML_PILLARS.length,
            provider: { "@id": `${SITE_URL}/#organization` },
            hasPart: { "@id": playlistListId },
          },
          {
            "@type": "ItemList",
            "@id": playlistListId,
            name: "Top 7 AI/ML playlists",
            numberOfItems: AI_ML_PILLARS.length,
            itemListElement: AI_ML_PILLARS.map((pillar, index) => ({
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
              { name: "AI/ML roadmap", path: "/ai-ml" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <AiMlPage />
    </>
  );
}
