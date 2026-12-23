import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_CATEGORIES, ALL_PAID_SAAS } from "@/data/tools";
import {
  CATALOG_STATS,
  alternativePath,
  categoryPath,
  getOrderedAlternatives,
  getPaidByCategory,
  getPrimarySwap,
} from "@/lib/catalog";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { formatInr } from "@/lib/utils";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Breadcrumbs,
  CatalogStatsRow,
  CategoryNav,
  PaidSwapCard,
} from "@/components/catalog/CatalogUI";

const TITLE = `Free Open-Source Alternatives to ${CATALOG_STATS.paidTools} Paid Apps`;
const DESCRIPTION = `Stop paying for SaaS. Compare ${CATALOG_STATS.paidTools} paid apps with free, self-hosted open-source alternatives: top swaps, license tiers, 8GB RAM compatibility and annual savings for Cursor, Notion, Figma, Postman, Vercel, Slack and more.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/alternatives",
  keywords: [
    "free open source alternatives",
    "open source alternatives to paid apps",
    "self-hosted alternatives",
    "SaaS alternatives",
    "free alternatives to Cursor",
    "free alternatives to Notion",
    "free alternatives to Figma",
    "reduce SaaS bills",
  ],
  imageTitle: `Free alternatives to ${CATALOG_STATS.paidTools} paid apps`,
  imageSubtitle:
    "Every swap mapped to verified open-source tools with license, RAM and savings details.",
  imageTag: "Paid-to-free swaps",
});

export default function AlternativesIndexPage() {
  const pageUrl = absoluteUrl("/alternatives");
  const listId = `${pageUrl}#swaps`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const sortedPaid = [...ALL_PAID_SAAS].sort(
    (a, b) => b.monthlyCostInr - a.monthlyCostInr || a.name.localeCompare(b.name)
  );
  const itemList = buildItemListJsonLd({
    id: listId,
    name: `Open-source alternatives to ${CATALOG_STATS.paidTools} paid apps`,
    description: DESCRIPTION,
    items: sortedPaid.map((paid) => ({
      url: alternativePath(paid.slug),
      name: `Free open-source alternatives to ${paid.name}`,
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
              { name: "Alternatives", path: "/alternatives" },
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
              items={[{ name: "Home", path: "/" }, { name: "Alternatives" }]}
            />
            <p className="mt-7 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
              <span className="h-px w-8 bg-[#FACC15]" />
              Paid-to-free swaps
            </p>
            <h1 className="zb-display mt-4 max-w-4xl text-[clamp(2.4rem,6.2vw,4.9rem)] text-white">
              Free alternatives to {CATALOG_STATS.paidTools} paid apps
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              Pick the paid tool you want to stop renting and see every mapped
              open-source replacement with its license tier, minimum RAM,
              GitHub repo, setup steps and estimated annual savings. Every swap
              links to a full tool page and a Docker Compose snippet when one is
              available.
            </p>
            <div className="mt-7">
              <CatalogStatsRow />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-[13px] font-bold text-[#08080a] transition-colors hover:bg-white"
              >
                Browse all {CATALOG_STATS.tools} tools
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/llms.txt"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-semibold text-[#D4D4D8] transition-colors hover:border-[#FACC15]/40 hover:text-white"
              >
                llms.txt for AI assistants
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
          <section className="mb-12">
            <h2 className="text-[22px] font-semibold tracking-tight text-white">
              Highest-cost paid apps first
            </h2>
            <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-[#8F8F98]">
              These are the priciest subscriptions in the OssVault dataset
              sorted by monthly cost. Each card shows the default open-source
              swap and potential yearly savings.
            </p>
            <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {sortedPaid.slice(0, 9).map((paid) => {
                const primary = getPrimarySwap(paid);
                const count = getOrderedAlternatives(paid).length;
                return (
                  <li key={paid.slug}>
                    <PaidSwapCard paid={paid} />
                    <p className="mt-2 px-1 text-[12px] text-[#6F6F78]">
                      {count} mapped {count === 1 ? "alternative" : "alternatives"}
                      {primary
                        ? ` · saves ~${formatInr(paid.monthlyCostInr * 12)}/yr`
                        : ""}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-[22px] font-semibold tracking-tight text-white">
              Browse swaps by category
            </h2>
            <p className="mt-2 text-[14px] text-[#8F8F98]">
              Jump to the open-source category pages for every tool, or open a
              paid swap page below.
            </p>
            <div className="mt-4">
              <CategoryNav />
            </div>
          </section>

          {ALL_CATEGORIES.map((category) => {
            const paidTools = getPaidByCategory(category);
            if (paidTools.length === 0) return null;
            return (
              <section
                key={category}
                id={categoryPath(category).split("/").pop()}
                className="mb-14 scroll-mt-24 last:mb-0"
              >
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div>
                    <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
                      Free {category} alternatives
                    </h2>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#8F8F98] uppercase">
                      {paidTools.length} paid {paidTools.length === 1 ? "app" : "apps"} ·{" "}
                      {paidTools.reduce(
                        (sum, paid) =>
                          sum + getOrderedAlternatives(paid).length,
                        0
                      )}{" "}
                      mapped swaps
                    </p>
                  </div>
                  <Link
                    href={categoryPath(category)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FACC15] transition-colors hover:text-white"
                  >
                    {category} tools
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {paidTools.map((paid) => (
                    <li key={paid.slug}>
                      <PaidSwapCard paid={paid} />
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
