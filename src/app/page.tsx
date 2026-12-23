import type { Metadata } from "next";
import { OssVaultApp } from "@/components/OssVaultApp";
import { JsonLd } from "@/components/JsonLd";
import { CATALOG_STATS, HOME_FAQS } from "@/lib/catalog";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  buildFaqJsonLd,
  buildGraph,
  makeOgImageUrl,
} from "@/lib/seo";

const HOME_TITLE = `OssVault — Kill the Student SaaS Tax | ${CATALOG_STATS.tools} Free Open-Source Tools`;
const HOME_SOCIAL_TITLE = "OssVault — Kill the Student SaaS Tax";
const HOME_SOCIAL_DESCRIPTION = `Discover ${CATALOG_STATS.tools} verified open-source tools that replace ${CATALOG_STATS.paidTools} paid SaaS apps. Check 8GB RAM compatibility, estimate savings in INR, and export a 1-click docker-compose.yml. Free forever.`;
const HOME_IMAGE = makeOgImageUrl({
  title: "Kill the Student SaaS Tax with Open Source",
  subtitle: `${CATALOG_STATS.tools} verified open-source tools, ${CATALOG_STATS.paidTools} paid-app swaps, 8GB RAM checks and Docker Compose snippets. Free forever.`,
  tag: "ossvault.xyz",
});

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: HOME_SOCIAL_TITLE,
    description: HOME_SOCIAL_DESCRIPTION,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    images: [
      {
        url: HOME_IMAGE,
        width: 1200,
        height: 630,
        alt: "OssVault — open-source tools to replace paid SaaS apps",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SOCIAL_TITLE,
    description: HOME_SOCIAL_DESCRIPTION,
    images: [HOME_IMAGE],
  },
};

export default function HomePage() {
  const faqId = `${SITE_URL}/#faq`;
  return (
    <>
      <JsonLd
        data={buildGraph([
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/#webpage`,
            url: SITE_URL,
            name: HOME_TITLE,
            description: SITE_DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#webapp` },
            mainEntity: { "@id": faqId },
            inLanguage: "en",
          },
          buildFaqJsonLd(HOME_FAQS, faqId),
        ])}
      />
      <OssVaultApp />
    </>
  );
}
