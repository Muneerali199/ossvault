import type { Metadata } from "next";
import { OopsPage } from "@/components/OopsPage";
import { JsonLd } from "@/components/JsonLd";
import {
  OOPS_FAQ,
  OOPS_PHASES,
  OOPS_RESOURCES,
} from "@/data/oops-roadmap";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const PLAYLIST_COUNT = OOPS_RESOURCES.length;
const PHASE_COUNT = OOPS_PHASES.length;
const VIDEO_COUNT = OOPS_RESOURCES.reduce(
  (sum, resource) => sum + resource.videos,
  0
);

const TITLE =
  "OOP Roadmap — Full Object-Oriented Programming Guide with 7 Free Playlists";
const DESCRIPTION = `Free OOP roadmap: ${PLAYLIST_COUNT} hand-picked YouTube playlists from Kunal Kushwaha, Safdar Dogar, IIT Roorkee, Itsruntym, The Curious Coder, ThinkX Academy and codeWithAryan, plus a complete guide to the 4 pillars, 14 core concepts, SOLID, design patterns, LLD and multithreading. ${PHASE_COUNT} phases, 20 weeks, ${VIDEO_COUNT} videos, ₹0.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/oops",
  keywords: [
    "OOP roadmap",
    "object oriented programming full course",
    "free OOP course",
    "OOP playlist",
    "OOP in Java course",
    "OOP in C++ full course",
    "SOLID principles",
    "design patterns in Java",
    "object oriented design",
    "low level design course",
    "LLD interview preparation",
    "OOP interview questions",
  ],
  imageTitle: "OOP Roadmap — Zero to LLD",
  imageSubtitle: `7 free playlists, ${VIDEO_COUNT} videos, ${PHASE_COUNT} phases and a full guide to OOP, SOLID, patterns and LLD.`,
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/oops");
  const resourceId = `${pageUrl}#learning-resource`;
  const listId = `${pageUrl}#playlists`;
  const faqId = `${pageUrl}#faq`;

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
              "Object-oriented programming fundamentals",
              "Classes and objects",
              "Encapsulation, abstraction, inheritance and polymorphism",
              "Constructors, destructors and object lifecycle",
              "Abstract classes and interfaces",
              "Method overloading and overriding",
              "Association, aggregation and composition",
              "Coupling and cohesion",
              "SOLID principles",
              "Design patterns: creational, structural and behavioral",
              "UML class diagrams",
              "Object-oriented design and low-level design",
              "Multithreading and thread safety",
              "OOP and LLD interview reasoning",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          {
            "@type": "ItemList",
            "@id": listId,
            name: "Free OOP YouTube playlists",
            numberOfItems: OOPS_RESOURCES.length,
            itemListElement: OOPS_RESOURCES.map((resource, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: resource.url,
              name: `${resource.playlistTitle} — ${resource.channel}`,
            })),
          },
          {
            "@type": "FAQPage",
            "@id": faqId,
            mainEntity: OOPS_FAQ.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
              },
            })),
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Learn", path: "/learn" },
              { name: "OOP roadmap", path: "/oops" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <OopsPage />
    </>
  );
}
