import type { Metadata } from "next";

export const SITE_URL = "https://ossvault.xyz";
export const SITE_NAME = "OssVault";
export const SITE_TITLE_DEFAULT = "OssVault — Kill the Student SaaS Tax";
export const SITE_DESCRIPTION =
  "OssVault is a free, license-aware, hardware-matched directory of 309 verified open-source tools that replace 103 paid SaaS apps across dev, AI, agents, automation, media and daily life. Check 8GB RAM compatibility, estimate savings, and export a 1-click docker-compose.yml.";

export const CREATOR = {
  name: "Muneer Ali",
  url: "https://muneerali.com",
  github: "https://github.com/Muneerali199",
  instagram: "https://www.instagram.com/muneer.exec",
  x: "https://x.com/Muneerali199",
};

export const REPO_URL = "https://github.com/Muneerali199/ossvault";
export const PRODUCT_HUNT_URL = "https://www.producthunt.com/posts/ossvault";

export const SITE_SAME_AS = [
  REPO_URL,
  PRODUCT_HUNT_URL,
  CREATOR.github,
  CREATOR.x,
  CREATOR.instagram,
  CREATOR.url,
];

export const SITE_LOGO_URL = `${SITE_URL}/logo-512.png`;

export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

export function truncateText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, Math.max(0, max - 1));
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > max * 0.6 ? lastSpace : cut.length).replace(/[,.;:\s]+$/, "")}…`;
}

export function makeOgImageUrl(input: {
  title: string;
  subtitle?: string;
  tag?: string;
}): string {
  const params = new URLSearchParams();
  params.set("title", truncateText(input.title, 90));
  if (input.subtitle) params.set("subtitle", truncateText(input.subtitle, 150));
  if (input.tag) params.set("tag", truncateText(input.tag, 40));
  return `/og?${params.toString()}`;
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  imageTitle?: string;
  imageSubtitle?: string;
  imageTag?: string;
}

export function buildPageMetadata(input: PageSeoInput): Metadata {
  const {
    title,
    description,
    path,
    keywords,
    type = "website",
    imageTitle,
    imageSubtitle,
    imageTag,
  } = input;
  const url = absoluteUrl(path);
  const image = makeOgImageUrl({
    title: imageTitle ?? title,
    subtitle: imageSubtitle ?? description,
    tag: imageTag ?? "OssVault",
  });

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageTitle ?? title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  id?: string
) {
  return {
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>,
  id?: string
) {
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildGraph(nodes: Array<Record<string, unknown>>) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function buildItemListJsonLd(input: {
  id?: string;
  name: string;
  description?: string;
  items: Array<{ url: string; name: string }>;
  numberOfItems?: number;
}) {
  return {
    "@type": "ItemList",
    ...(input.id ? { "@id": input.id } : {}),
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    numberOfItems: input.numberOfItems ?? input.items.length,
    itemListElement: input.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(item.url),
      name: item.name,
    })),
  };
}

export function buildSiteGraphJsonLd() {
  const organizationId = `${SITE_URL}/#organization`;
  const websiteId = `${SITE_URL}/#website`;
  const appId = `${SITE_URL}/#webapp`;

  return buildGraph([
    {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      alternateName: "Oss Vault",
      url: SITE_URL,
      description:
        "OssVault is a free, license-aware, hardware-matched directory of open-source tools and paid SaaS alternatives, built by Muneer Ali.",
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: SITE_LOGO_URL,
        contentUrl: SITE_LOGO_URL,
        width: 512,
        height: 512,
        caption: "OssVault logo",
      },
      image: { "@id": `${SITE_URL}/#logo` },
      founder: {
        "@type": "Person",
        "@id": `${CREATOR.url}/#person`,
        name: CREATOR.name,
        url: CREATOR.url,
        sameAs: [CREATOR.github, CREATOR.instagram, CREATOR.x],
      },
      sameAs: SITE_SAME_AS,
      knowsAbout: [
        "open-source software",
        "self-hosted apps",
        "free SaaS alternatives",
        "Docker Compose",
        "developer tools",
        "local AI",
      ],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: "OssVault — open-source alternative stack",
      description: SITE_DESCRIPTION,
      inLanguage: "en",
      publisher: { "@id": organizationId },
      about: { "@id": appId },
    },
    {
      "@type": "WebApplication",
      "@id": appId,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Any modern web browser",
      browserRequirements: "Works in all modern browsers; directory pages are server-rendered.",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free forever, no account required",
      },
      featureList: [
        "309 verified open-source tools",
        "103 paid SaaS alternatives",
        "License tier checks: true open source, copyleft, source-available",
        "8GB RAM and GPU hardware matching",
        "1-click docker-compose.yml stack export",
        "Savings calculator in INR and USD",
        "Free developer roadmaps and courses",
      ],
      publisher: { "@id": organizationId },
    },
  ]);
}
