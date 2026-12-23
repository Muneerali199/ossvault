import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  ShieldCheck,
  Terminal,
  Wallet,
} from "lucide-react";
import { ALL_PAID_SAAS } from "@/data/tools";
import {
  CATALOG_STATS,
  alternativePath,
  categoryPath,
  getOrderedAlternatives,
  getPaidFaqs,
  licenseTierLabel,
  licenseTierShort,
  toolHardwareSummary,
  toolPath,
} from "@/lib/catalog";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildGraph,
  buildPageMetadata,
  truncateText,
} from "@/lib/seo";
import { formatInr, formatStars } from "@/lib/utils";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Breadcrumbs,
  LicenseBadge,
  PaidSwapCard,
  ToolListCard,
} from "@/components/catalog/CatalogUI";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_PAID_SAAS.map((paid) => ({ slug: paid.slug }));
}

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const paid = ALL_PAID_SAAS.find((candidate) => candidate.slug === slug);
  if (!paid) return {};
  const alternatives = getOrderedAlternatives(paid);
  const primary = alternatives[0];
  const count = alternatives.length;
  const title = truncateText(
    `Free Open-Source Alternatives to ${paid.name} (${count} ${count === 1 ? "Pick" : "Picks"})`,
    68
  );
  const altPhrase =
    count > 1 && primary
      ? `${primary.name} and ${count - 1} more free ${count - 1 === 1 ? "alternative" : "alternatives"}`
      : primary
        ? primary.name
        : "open-source tools";
  const description = truncateText(
    `Replace ${paid.name} (about ${formatInr(paid.monthlyCostInr)}/mo) with ${altPhrase}. Compare licenses, RAM needs, setup steps and save about ${formatInr(paid.monthlyCostInr * 12)}/year.`,
    175
  );

  return buildPageMetadata({
    title,
    description,
    path: alternativePath(paid.slug),
    keywords: [
      `${paid.name} alternative`,
      `free ${paid.name} alternative`,
      `open source ${paid.name} replacement`,
      `${paid.name} vs ${primary?.name ?? "open source"}`,
      `self-hosted ${paid.name} alternative`,
      ...(primary ? [primary.name] : []),
    ],
    type: "article",
    imageTitle: `Free open-source alternatives to ${paid.name}`,
    imageSubtitle: primary
      ? `Best pick: ${primary.name} — ${primary.tagline} Save about ${formatInr(paid.monthlyCostInr * 12)}/year.`
      : `Save about ${formatInr(paid.monthlyCostInr * 12)}/year with open-source tools.`,
    imageTag: "Paid-to-free swap",
  });
}

export default async function AlternativePage({ params }: PageProps) {
  const { slug } = await params;
  const paid = ALL_PAID_SAAS.find((candidate) => candidate.slug === slug);
  if (!paid) notFound();

  const alternatives = getOrderedAlternatives(paid);
  const primary = alternatives[0];
  if (!primary) notFound();

  const rest = alternatives.slice(1);
  const faqs = getPaidFaqs(paid, alternatives);
  const annualInr = paid.monthlyCostInr * 12;
  const annualUsd = paid.monthlyCostUsd * 12;
  const eightGbReady = alternatives.filter(
    (tool) => !tool.gpuRequired && tool.minRamGb <= 8
  );
  const pageUrl = absoluteUrl(alternativePath(paid.slug));
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const faqId = `${pageUrl}#faq`;
  const listId = `${pageUrl}#alternatives`;
  const pageTitle = `Free Open-Source Alternatives to ${paid.name}`;

  const sameCategoryPaid = ALL_PAID_SAAS.filter(
    (candidate) => candidate.category === paid.category && candidate.slug !== paid.slug
  );
  const relatedPaid = [
    ...sameCategoryPaid,
    ...ALL_PAID_SAAS.filter(
      (candidate) =>
        candidate.slug !== paid.slug && candidate.category !== paid.category
    ).sort(
      (a, b) => b.monthlyCostInr - a.monthlyCostInr || a.name.localeCompare(b.name)
    ),
  ]
    .sort((a, b) => {
      const aSame = a.category === paid.category ? 1 : 0;
      const bSame = b.category === paid.category ? 1 : 0;
      return bSame - aSame || b.monthlyCostInr - a.monthlyCostInr;
    })
    .slice(0, 6);

  const itemList = {
    "@type": "ItemList",
    "@id": listId,
    name: pageTitle,
    description: `${alternatives.length} free open-source alternatives to ${paid.name}`,
    numberOfItems: alternatives.length,
    itemListElement: alternatives.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        "@id": `${absoluteUrl(toolPath(tool.slug))}#software`,
        name: tool.name,
        url: absoluteUrl(toolPath(tool.slug)),
        description: tool.tagline,
        applicationCategory: tool.category,
        operatingSystem: "Linux, macOS, Windows",
        license: tool.licenseType,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Free to self-host",
        },
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-white">
      <Navbar />
      <JsonLd
        data={buildGraph([
          {
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: pageTitle,
            description: `Free open-source alternatives to ${paid.name}, including ${primary.name}. Compare licences, hardware requirements and savings.`,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": listId },
            mainEntity: { "@id": listId },
            breadcrumb: { "@id": breadcrumbId },
            inLanguage: "en",
          },
          itemList,
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Alternatives", path: "/alternatives" },
              { name: paid.name, path: alternativePath(paid.slug) },
            ],
            breadcrumbId
          ),
          buildFaqJsonLd(faqs, faqId),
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
                { name: "Alternatives", path: "/alternatives" },
                { name: paid.name },
              ]}
            />

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <Link
                href={categoryPath(paid.category)}
                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#D4D4D8] uppercase transition-colors hover:border-[#FACC15]/40 hover:text-[#FACC15]"
              >
                {paid.category}
              </Link>
              <span className="rounded-full border border-white/[0.1] px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#8F8F98] uppercase">
                Paid app · ~{formatInr(paid.monthlyCostInr)}/mo
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/[0.07] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#4ADE80] uppercase">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                {alternatives.length} free {alternatives.length === 1 ? "swap" : "swaps"}
              </span>
            </div>

            <h1 className="zb-display mt-5 max-w-5xl text-[clamp(2.3rem,5.8vw,4.6rem)] text-white">
              Free open-source alternatives to {paid.name}
            </h1>
            <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[#D4D4D8] sm:text-[18px]">
              {paid.name} is listed at roughly{" "}
              <strong className="text-white">
                {formatInr(paid.monthlyCostInr)}/month (${paid.monthlyCostUsd}/month)
              </strong>{" "}
              for {paid.shortDesc.toLowerCase()}. OssVault maps{" "}
              {alternatives.length} free open-source{" "}
              {alternatives.length === 1 ? "replacement" : "replacements"} that
              you can run locally or self-host — starting with {primary.name}.
            </p>

            <div className="mt-7 max-w-4xl rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5 sm:p-6">
              <p className="font-mono text-[10px] tracking-[0.18em] text-[#FACC15] uppercase">
                Quick answer
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#E4E4E7] sm:text-[16px]">
                The best free open-source alternative to{" "}
                <strong className="text-white">{paid.name}</strong> is{" "}
                <Link
                  href={toolPath(primary.slug)}
                  className="font-semibold text-[#FACC15] underline underline-offset-4 hover:text-white"
                >
                  {primary.name}
                </Link>
                : {primary.tagline} It is released under {primary.licenseType} (
                {licenseTierShort(primary.licenseTier)}),{" "}
                {toolHardwareSummary(primary).toLowerCase()}, and replacing{" "}
                {paid.name} saves about{" "}
                <strong className="text-white">{formatInr(annualInr)} per year</strong>{" "}
                (${annualUsd}/year) in software fees.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link
                  href={toolPath(primary.slug)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-2 text-[12.5px] font-bold text-[#08080a] transition-colors hover:bg-white"
                >
                  {primary.name} setup & specs
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                {primary.githubUrl && (
                  <a
                    href={primary.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-4 py-2 text-[12.5px] font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    {primary.name} on GitHub
                  </a>
                )}
                <Link
                  href="/#stack-builder"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-4 py-2 text-[12.5px] font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  Build my free stack
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
          <section>
            <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[30px]">
              {paid.name} cost vs a free open-source replacement
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase">
                  Paid app
                </p>
                <p className="mt-2 text-[22px] font-semibold text-white">
                  {paid.name}
                </p>
                <p className="mt-2 text-[28px] font-bold tracking-tight text-[#F87171]">
                  ~{formatInr(paid.monthlyCostInr)}
                  <span className="text-[13px] font-normal text-[#8F8F98]">/mo</span>
                </p>
                <p className="mt-1 text-[13px] text-[#8F8F98]">
                  ${paid.monthlyCostUsd}/mo · ~{formatInr(annualInr)}/yr · $
                  {annualUsd}/yr
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
                  {paid.shortDesc}
                </p>
              </div>

              <div className="rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                  Best free swap
                </p>
                <p className="mt-2 text-[22px] font-semibold text-white">
                  <Link
                    href={toolPath(primary.slug)}
                    className="transition-colors hover:text-[#FACC15]"
                  >
                    {primary.name}
                  </Link>
                </p>
                <p className="mt-2 text-[28px] font-bold tracking-tight text-[#4ADE80]">
                  ₹0
                  <span className="text-[13px] font-normal text-[#8F8F98]">
                    /mo software fee
                  </span>
                </p>
                <p className="mt-1 text-[13px] text-[#8F8F98]">
                  {primary.licenseType} · {licenseTierShort(primary.licenseTier)} ·{" "}
                  {primary.selfHostCostNote}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
                  {toolHardwareSummary(primary)}.{" "}
                  {primary.macSiliconNative
                    ? "Apple Silicon native."
                    : "Check Apple Silicon notes before installing."}
                </p>
              </div>

              <div className="rounded-2xl border border-[#4ADE80]/25 bg-[#4ADE80]/[0.05] p-5">
                <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#4ADE80] uppercase">
                  <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                  Potential savings
                </p>
                <p className="mt-2 text-[34px] font-bold tracking-tight text-white">
                  {formatInr(annualInr)}
                  <span className="text-[14px] font-normal text-[#8F8F98]">/yr</span>
                </p>
                <p className="mt-1 text-[13px] text-[#8F8F98]">
                  ≈ {formatInr(paid.monthlyCostInr)}/mo · ${annualUsd}/yr
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
                  Estimated software-licence savings if {primary.name} replaces{" "}
                  {paid.name}. Self-hosting may add electricity or VPS costs.
                  {eightGbReady.length > 0
                    ? ` ${eightGbReady.length} of ${alternatives.length} listed ${alternatives.length === 1 ? "alternative fits" : "alternatives fit"} an 8GB RAM laptop.`
                    : ""}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
                  All {alternatives.length} free{" "}
                  {alternatives.length === 1 ? "alternative" : "alternatives"} to{" "}
                  {paid.name}
                </h2>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#8F8F98] uppercase">
                  Ranked by OssVault default pick, then GitHub stars
                </p>
              </div>
            </div>

            <article className="mt-6 rounded-3xl border border-[#FACC15]/30 bg-[#0c0c0f] p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FACC15] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] text-[#08080a] uppercase">
                  #1 best pick
                </span>
                <LicenseBadge tier={primary.licenseTier} />
                <Link
                  href={categoryPath(primary.category)}
                  className="font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase transition-colors hover:text-[#FACC15]"
                >
                  {primary.category}
                </Link>
              </div>
              <h3 className="mt-3 text-[28px] font-semibold tracking-tight text-white sm:text-[34px]">
                <Link
                  href={toolPath(primary.slug)}
                  className="transition-colors hover:text-[#FACC15]"
                >
                  {primary.name}
                </Link>
              </h3>
              <p className="mt-2 max-w-3xl text-[15.5px] leading-relaxed text-[#D4D4D8]">
                {primary.tagline}
              </p>
              <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-[#8F8F98]">
                {primary.name} is released under {primary.licenseType} (
                {licenseTierLabel(primary.licenseTier).toLowerCase()}).{" "}
                {primary.licenseNote} It has {formatStars(primary.githubStars)}{" "}
                GitHub stars, {toolHardwareSummary(primary).toLowerCase()}, and is
                tested on {primary.testedHardware.join(", ")}.
              </p>

              <div className="mt-5 grid gap-5 lg:grid-cols-2">
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                    Install {primary.name}
                  </h4>
                  <pre className="mt-2 overflow-x-auto rounded-xl border border-white/[0.08] bg-[#060607] p-4 font-mono text-[12.5px] leading-relaxed text-[#FACC15]">
                    <code>{primary.installCommand}</code>
                  </pre>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <Link
                      href={toolPath(primary.slug)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-2 text-[12.5px] font-bold text-[#08080a] transition-colors hover:bg-white"
                    >
                      Full setup & specs
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    {primary.websiteUrl && (
                      <a
                        href={primary.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] px-4 py-2 text-[12.5px] font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                      >
                        Official site
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    Setup steps
                  </h4>
                  <ol className="mt-2 space-y-2.5">
                    {primary.englishSetupSteps.map((step, index) => (
                      <li
                        key={`${primary.slug}-paid-step-${index}`}
                        className="flex gap-3 text-[13.5px] leading-relaxed text-[#D4D4D8]"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FACC15] font-mono text-[10px] font-bold text-[#08080a]">
                          {index + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>

            {rest.length > 0 && (
              <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((tool) => (
                  <li key={tool.slug}>
                    <ToolListCard tool={tool} />
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="mt-14">
            <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[30px]">
              How to switch from {paid.name} to {primary.name}
            </h2>
            <ol className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                {
                  title: "Check your hardware",
                  text: `${primary.name} has a hardware label of "${primary.hardwareLabel}". ${toolHardwareSummary(primary)}. ${primary.gpuRequired ? "You need a dedicated GPU for acceptable speed." : "No dedicated GPU is required."}`,
                },
                {
                  title: "Install the open-source tool",
                  text: `Run "${primary.installCommand}" or follow the official install guide on ${primary.websiteUrl || "GitHub"}. ${primary.dockerServiceSnippet ? "A Docker Compose service snippet is available on the tool page." : ""}`,
                },
                {
                  title: "Configure and test with real work",
                  text: `Follow the ${primary.englishSetupSteps.length} setup steps on the ${primary.name} page. Import or recreate one small project from ${paid.name} first, and keep the paid account active while you verify the workflow.`,
                },
                {
                  title: "Migrate data and cancel the subscription",
                  text: `Export your data from ${paid.name}, finish the migration into ${primary.name}, and cancel ${paid.name} once the replacement is verified. That removes about ${formatInr(annualInr)} per year ($${annualUsd}/year) in software fees.`,
                },
              ].map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 text-[17px] font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14" id="faq">
            <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[30px]">
              {paid.name} alternatives FAQ
            </h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <h3 className="text-[16px] font-semibold text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.08] pb-4">
              <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[30px]">
                Other paid apps with free open-source swaps
              </h2>
              <Link
                href="/alternatives"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FACC15] transition-colors hover:text-white"
              >
                All {CATALOG_STATS.paidTools} swaps
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-6 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPaid.map((related) => (
                <li key={related.slug}>
                  <PaidSwapCard paid={related} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
