import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_CATEGORIES } from "@/data/tools";
import {
  CATALOG_STATS,
  CATEGORY_COPY,
  categoryLabel,
  categoryPath,
  getPaidByCategory,
  getToolsByCategory,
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
} from "@/components/catalog/CatalogUI";

const TITLE = `Open-Source Tool Categories — ${CATALOG_STATS.categories} Categories, ${CATALOG_STATS.tools} Tools`;
const DESCRIPTION = `Explore ${CATALOG_STATS.tools} open-source tools across ${CATALOG_STATS.categories} categories on OssVault: AI, agents and code, dev tools, databases, cloud, security, automation, design, video, productivity and daily life. Every category lists free paid-app alternatives.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/categories",
  keywords: [
    "open source tool categories",
    "open source software categories",
    "best open source tools by category",
    "self-hosted software categories",
  ],
  imageTitle: `${CATALOG_STATS.categories} categories of open-source tools`,
  imageSubtitle: `AI, dev tools, databases, design, video, productivity and daily life — ${CATALOG_STATS.tools} free tools in total.`,
  imageTag: "Categories",
});

export default function CategoriesIndexPage() {
  const pageUrl = absoluteUrl("/categories");
  const listId = `${pageUrl}#categories`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const itemList = buildItemListJsonLd({
    id: listId,
    name: `Open-source tool categories on OssVault`,
    description: DESCRIPTION,
    items: ALL_CATEGORIES.map((category) => ({
      url: categoryPath(category),
      name: `Open-source ${categoryLabel(category)}`,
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
              { name: "Categories", path: "/categories" },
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
              items={[{ name: "Home", path: "/" }, { name: "Categories" }]}
            />
            <p className="mt-7 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
              <span className="h-px w-8 bg-[#FACC15]" />
              Browse by category
            </p>
            <h1 className="zb-display mt-4 max-w-4xl text-[clamp(2.4rem,6.2vw,4.9rem)] text-white">
              Open-source tool categories
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              {CATALOG_STATS.tools} tools across {CATALOG_STATS.categories}{" "}
              categories, each with license tier, hardware requirements and
              mapped paid-app alternatives. Pick a category to see every
              open-source option and the paid subscriptions it can replace.
            </p>
            <div className="mt-7">
              <CatalogStatsRow />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-[13px] font-bold text-[#08080a] transition-colors hover:bg-white"
              >
                All {CATALOG_STATS.tools} tools
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/alternatives"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-semibold text-[#D4D4D8] transition-colors hover:border-[#FACC15]/40 hover:text-white"
              >
                Paid app alternatives
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
          <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_CATEGORIES.map((category) => {
              const tools = getToolsByCategory(category);
              const paidTools = getPaidByCategory(category);
              return (
                <li key={category}>
                  <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/35 hover:bg-[#101014]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
                        {tools.length} tools
                      </span>
                      {paidTools.length > 0 && (
                        <span className="rounded-full border border-[#FACC15]/25 px-2 py-0.5 font-mono text-[10px] text-[#FACC15]">
                          {paidTools.length} paid {paidTools.length === 1 ? "swap" : "swaps"}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2 text-[21px] font-semibold tracking-tight text-white">
                      <Link
                        href={categoryPath(category)}
                        className="transition-colors group-hover:text-[#FACC15]"
                      >
                        Open-source {categoryLabel(category)}
                      </Link>
                    </h2>
                    <p className="mt-2 line-clamp-4 text-[13.5px] leading-relaxed text-[#8F8F98]">
                      {CATEGORY_COPY[category]}
                    </p>
                    <p className="mt-4 text-[12px] text-[#6F6F78]">
                      Popular: {tools.slice(0, 3).map((tool) => tool.name).join(", ")}
                    </p>
                    <Link
                      href={categoryPath(category)}
                      className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12.5px] font-semibold text-[#FACC15] transition-colors hover:text-white"
                    >
                      Browse {categoryLabel(category)}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export const dynamic = "force-static";
