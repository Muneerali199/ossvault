import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_CATEGORIES, ALL_OSS_TOOLS } from "@/data/tools";
import {
  CATALOG_STATS,
  CATEGORY_COPY,
  categoryLabel,
  categoryPath,
  getToolsByCategory,
  toolPath,
} from "@/lib/catalog";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Breadcrumbs,
  CatalogStatsRow,
  CategoryNav,
  ToolListCard,
} from "@/components/catalog/CatalogUI";

const TITLE = `All ${CATALOG_STATS.tools} Open-Source Tools — License, RAM & Docker Checked`;
const DESCRIPTION = `Browse all ${CATALOG_STATS.tools} open-source tools on OssVault across ${CATALOG_STATS.categories} categories: free alternatives to ${CATALOG_STATS.paidTools} paid apps, with real license tiers, GitHub activity, minimum RAM, GPU needs, setup steps and ${CATALOG_STATS.dockerSnippets} Docker Compose snippets.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/tools",
  keywords: [
    "open source tools",
    "free open source software directory",
    "self-hosted apps",
    "open source alternatives to paid apps",
    "docker compose tools",
    "free developer tools",
  ],
  imageTitle: `All ${CATALOG_STATS.tools} open-source tools`,
  imageSubtitle: `License-checked, RAM-matched and Docker-ready. Free alternatives to ${CATALOG_STATS.paidTools} paid SaaS apps.`,
  imageTag: "Open-source directory",
});

export default function ToolsIndexPage() {
  const pageUrl = absoluteUrl("/tools");
  const listId = `${pageUrl}#tools`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const itemList = buildItemListJsonLd({
    id: listId,
    name: `All ${CATALOG_STATS.tools} open-source tools on OssVault`,
    description: DESCRIPTION,
    items: ALL_OSS_TOOLS.map((tool) => ({
      url: toolPath(tool.slug),
      name: tool.name,
    })),
  });

  return (
    <div className="min-h-screen bg-[#08080a] text-white">
      <Navbar />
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
            mainEntity: { "@id": listId },
            breadcrumb: { "@id": breadcrumbId },
            inLanguage: "en",
          },
          itemList,
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Open-source tools", path: "/tools" },
            ],
            breadcrumbId
          ),
        ])}
      />

      <main>
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-60" />
            <div className="absolute -top-40 right-[-8%] h-[520px] w-[520px] rounded-full bg-[#FACC15]/[0.09] blur-[140px]" />
          </div>
          <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-16">
            <Breadcrumbs
              items={[{ name: "Home", path: "/" }, { name: "Open-source tools" }]}
            />
            <p className="mt-7 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
              <span className="h-px w-8 bg-[#FACC15]" />
              Full directory
            </p>
            <h1 className="zb-display mt-4 max-w-4xl text-[clamp(2.4rem,6.2vw,4.9rem)] text-white">
              All {CATALOG_STATS.tools} open-source tools
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              Every tool in the OssVault directory, grouped by category. Each
              listing includes its real license tier, GitHub stars, minimum RAM
              and GPU requirement, the paid app it can replace, and estimated
              monthly savings. No affiliate links, no signup.
            </p>
            <div className="mt-7">
              <CatalogStatsRow />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/alternatives"
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-[13px] font-bold text-[#08080a] transition-colors hover:bg-white"
              >
                Paid app alternatives
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/llms.txt"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-semibold text-[#D4D4D8] transition-colors hover:border-[#FACC15]/40 hover:text-white"
              >
                llms.txt for AI assistants
              </Link>
            </div>
            <div className="mt-8">
              <CategoryNav />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
          {ALL_CATEGORIES.map((category) => {
            const tools = getToolsByCategory(category);
            const slug = categoryPath(category).split("/").pop();
            return (
              <section
                key={category}
                id={slug}
                className="mb-14 scroll-mt-24 last:mb-0"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
                      Open-source {categoryLabel(category)}
                    </h2>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#8F8F98] uppercase">
                      {tools.length} tools in this category
                    </p>
                  </div>
                  <Link
                    href={categoryPath(category)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FACC15] transition-colors hover:text-white"
                  >
                    {category} category page
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <p className="mt-4 max-w-4xl text-[14px] leading-relaxed text-[#8F8F98]">
                  {CATEGORY_COPY[category]}
                </p>
                <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {tools.map((tool) => (
                    <li key={tool.slug}>
                      <ToolListCard tool={tool} showCategory={false} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export const dynamic = "force-static";
