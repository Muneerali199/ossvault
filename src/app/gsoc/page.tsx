import type { Metadata } from "next";
import { GsocPage } from "@/components/GsocPage";
import { JsonLd } from "@/components/JsonLd";
import {
  GSOC_FAQ,
  GSOC_KEY_DATES,
  GSOC_PHASES,
  GSOC_TOOLS,
} from "@/data/gsoc-guide";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TOOL_COUNT = GSOC_TOOLS.length;
const PHASE_COUNT = GSOC_PHASES.length;

const TITLE = `GSoC 2027 Full Guide — Official Dates, ${TOOL_COUNT} Tools & Proposal Tips`;
const DESCRIPTION = `Google Summer of Code 2027 guide: official timeline (applications 15–30 March 2027), ${TOOL_COUNT} tools like goodfirstissue.dev, CodeTriage, Google Antigravity, GitHub Copilot and GitHub CLI with what each is used for, a ${PHASE_COUNT}-phase roadmap, proposal outline and checklist.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/gsoc",
  keywords: [
    "GSoC 2027 guide",
    "Google Summer of Code 2027",
    "GSoC timeline 2027",
    "GSoC proposal",
    "goodfirstissue.dev",
    "CodeTriage",
    "Google Antigravity",
    "GitHub Copilot",
    "GitHub CLI",
    "GSoC tools",
    "open source contribution guide",
    "GSoC eligibility",
  ],
  imageTitle: "GSoC 2027. Full guide.",
  imageSubtitle: `Official dates, ${TOOL_COUNT} tools, ${PHASE_COUNT}-phase roadmap, proposal outline and checklist.`,
  imageTag: "OssVault GSoC",
});

export default function Page() {
  const pageUrl = absoluteUrl("/gsoc");
  const listId = `${pageUrl}#tools`;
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
            mainEntity: { "@id": listId },
            breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            inLanguage: "en",
          },
          {
            "@type": "ItemList",
            "@id": listId,
            name: "GSoC 2027 tools",
            numberOfItems: GSOC_TOOLS.length,
            itemListElement: GSOC_TOOLS.map((tool, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: tool.url,
              name: tool.name,
            })),
          },
          {
            "@type": "ItemList",
            "@id": `${pageUrl}#timeline`,
            name: "GSoC 2027 official timeline",
            numberOfItems: GSOC_KEY_DATES.length,
            itemListElement: GSOC_KEY_DATES.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `${item.date}: ${item.title}`,
            })),
          },
          {
            "@type": "FAQPage",
            "@id": faqId,
            mainEntity: GSOC_FAQ.map((item) => ({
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
              { name: "GSoC 2027 guide", path: "/gsoc" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <GsocPage />
    </>
  );
}
