import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ALL_CATEGORIES } from "@/data/tools";
import {
  CATALOG_STATS,
  CATEGORY_COPY,
  categoryPath,
  categoryLabel,
  categoryToSlug,
  getCategoryBySlug,
  getPaidByCategory,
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
  truncateText,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Breadcrumbs,
  CategoryNav,
  PaidSwapCard,
  ToolListCard,
} from "@/components/catalog/CatalogUI";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_CATEGORIES.map((category) => ({
    slug: categoryToSlug(category),
  }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  const tools = getToolsByCategory(category);
  const paidTools = getPaidByCategory(category);
  const label = categoryLabel(category);
  const title = truncateText(
    `Best Open-Source ${label} (${tools.length}) — Free & Self-Hosted`,
    68
  );
  const description = truncateText(
    `${CATEGORY_COPY[category]} ${tools.length} tools, ${paidTools.length} paid-app swaps, licenses, RAM needs and setup steps.`,
    175
  );

  return buildPageMetadata({
    title,
    description,
    path: categoryPath(category),
    keywords: [
      `open source ${label}`,
      `best ${label} open source`,
      `free ${label}`,
      `self-hosted ${category.toLowerCase()} apps`,
      `free alternatives ${category}`,
      `open source ${category} alternatives`,
    ],
    imageTitle: `Best open-source ${label}`,
    imageSubtitle: `${tools.length} license-checked tools${paidTools.length > 0 ? ` and ${paidTools.length} free paid-app swaps` : ""} on OssVault.`,
    imageTag: `${category} · OssVault`,
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const tools = getToolsByCategory(category);
  const paidTools = getPaidByCategory(category);
  const pageUrl = absoluteUrl(categoryPath(category));
  const label = categoryLabel(category);
  const pageTitle = `Best Open-Source ${label} (${tools.length}) — Free & Self-Hosted`;
  const description = truncateText(CATEGORY_COPY[category], 300);
  const listId = `${pageUrl}#tools`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const eightGbReady = tools.filter(
    (tool) => !tool.gpuRequired && tool.minRamGb <= 8
  );
  const itemList = buildItemListJsonLd({
    id: listId,
    name: pageTitle,
    description,
    items: tools.map((tool) => ({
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
            name: pageTitle,
            description,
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
              { name: category, path: categoryPath(category) },
            ],
            breadcrumbId
          ),
        ])}
      />

      <main>
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-60" />
            <div className="absolute -top-44 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#FACC15]/[0.09] blur-[140px]" />
          </div>
          <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-14">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Categories", path: "/categories" },
                { name: category },
              ]}
            />
            <p className="mt-7 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
              <span className="h-px w-8 bg-[#FACC15]" />
              Category · {tools.length} tools
            </p>
            <h1 className="zb-display mt-4 max-w-4xl text-[clamp(2.3rem,5.8vw,4.6rem)] text-white">
              Open-source {label}
            </h1>
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              {CATEGORY_COPY[category]}
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-[12px] text-[#8F8F98]">
              <span className="rounded-full border border-white/[0.08] px-3 py-1">
                {tools.length} open-source tools
              </span>
              <span className="rounded-full border border-white/[0.08] px-3 py-1">
                {eightGbReady.length} fit 8GB RAM
              </span>
              {paidTools.length > 0 && (
                <span className="rounded-full border border-[#FACC15]/25 px-3 py-1 text-[#FACC15]">
                  {paidTools.length} paid {paidTools.length === 1 ? "app" : "apps"} swapped
                </span>
              )}
              <span className="rounded-full border border-white/[0.08] px-3 py-1">
                {CATALOG_STATS.categories} categories total
              </span>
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
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
                  All {tools.length} open-source {label}
                </h2>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#8F8F98] uppercase">
                  Sorted by GitHub stars
                </p>
              </div>
            </div>
            <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <ToolListCard tool={tool} showCategory={false} />
                </li>
              ))}
            </ul>
          </section>

          {paidTools.length > 0 && (
            <section className="mt-14">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
                    Free alternatives to paid {category} apps
                  </h2>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#8F8F98] uppercase">
                    {paidTools.length} paid {paidTools.length === 1 ? "app" : "apps"} ·{" "}
                    {paidTools.reduce(
                      (sum, paid) => sum + paid.monthlyCostInr,
                      0
                    ).toLocaleString("en-IN")}{" "}
                    in combined monthly fees
                  </p>
                </div>
                <Link
                  href="/alternatives"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FACC15] transition-colors hover:text-white"
                >
                  All swaps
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
          )}

          <section className="mt-14">
            <h2 className="text-[22px] font-semibold tracking-tight text-white">
              Browse other categories
            </h2>
            <div className="mt-4">
              <CategoryNav activeSlug={slug} />
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
