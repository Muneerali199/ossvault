import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ExternalLink,
  Github,
  HeartHandshake,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { CATALOG_STATS } from "@/lib/catalog";
import {
  CREATOR,
  PRODUCT_HUNT_URL,
  REPO_URL,
  SITE_SAME_AS,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Breadcrumbs,
  CatalogStatsRow,
} from "@/components/catalog/CatalogUI";

const TITLE = "About OssVault — Methodology, Verification & Muneer Ali";
const DESCRIPTION =
  "OssVault is a free, independent directory of 309 open-source tools created by Muneer Ali. Learn how every listing is checked: license tier, GitHub activity, RAM and GPU needs, paid-app mapping and editorial independence.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/about",
  keywords: [
    "about OssVault",
    "OssVault Muneer Ali",
    "open source tool directory methodology",
    "how OssVault verifies tools",
    "license-aware open source directory",
  ],
  imageTitle: "About OssVault",
  imageSubtitle:
    "License-aware, hardware-matched and independent. How 309 open-source tools are verified and mapped to paid SaaS alternatives.",
  imageTag: "About",
});

const VERIFICATION_STEPS = [
  {
    title: "License honesty first",
    text: "Every tool is classified as True OSS (permissive), Copyleft or Source-available. Source-available tools are never presented as permissive open source, and the exact license string from the project is shown alongside its tier.",
  },
  {
    title: "Activity and ecosystem checks",
    text: "Each listing records the GitHub repository, stars, open issues and last commit date so you can spot abandoned projects before you build a stack around them. OssVault's sync script refreshes GitHub metadata.",
  },
  {
    title: "Hardware match for real laptops",
    text: "Minimum RAM, storage, GPU requirement and Apple Silicon support are attached to every tool, with a hardware label and tested devices. The 8GB RAM profile filters out tools that would swap or crash on a budget laptop.",
  },
  {
    title: "Setup steps and Docker snippets",
    text: "Every tool includes an install command and plain-English setup steps. Tools that ship an official container also get a ready Docker Compose service snippet with the right service name, ports and environment notes.",
  },
  {
    title: "Paid-app mapping and savings",
    text: "Paid subscriptions are mapped to one or more open-source replacements. Savings are estimates in INR and USD based on listed subscription prices, with self-hosting cost notes so the comparison stays honest.",
  },
];

export default function AboutPage() {
  const pageUrl = absoluteUrl("/about");
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const personId = `${CREATOR.url}/#person`;

  return (
    <div className="min-h-screen bg-[#08080a] text-white">
      <Navbar />
      <JsonLd
        data={buildGraph([
          {
            "@type": "AboutPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: TITLE,
            description: DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#organization` },
            mainEntity: { "@id": personId },
            breadcrumb: { "@id": breadcrumbId },
            inLanguage: "en",
          },
          {
            "@type": "Person",
            "@id": personId,
            name: CREATOR.name,
            url: CREATOR.url,
            jobTitle: "Founder and maintainer of OssVault",
            description:
              "Muneer Ali is the independent developer behind OssVault, a license-aware directory of open-source tools and paid SaaS alternatives.",
            sameAs: [CREATOR.github, CREATOR.instagram, CREATOR.x],
            worksFor: { "@id": `${SITE_URL}/#organization` },
            knowsAbout: [
              "open-source software",
              "self-hosted apps",
              "developer tools",
              "Docker Compose",
              "local AI",
            ],
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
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
          <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-16">
            <Breadcrumbs
              items={[{ name: "Home", path: "/" }, { name: "About" }]}
            />
            <p className="mt-7 flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
              <span className="h-px w-8 bg-[#FACC15]" />
              About
            </p>
            <h1 className="zb-display mt-4 max-w-4xl text-[clamp(2.5rem,6.2vw,5rem)] text-white">
              About OssVault
            </h1>
            <p className="mt-5 max-w-3xl text-[16px] leading-relaxed text-[#D4D4D8] sm:text-[18px]">
              OssVault is a free, independent directory of{" "}
              {CATALOG_STATS.tools} open-source tools that replace{" "}
              {CATALOG_STATS.paidTools} paid SaaS apps. Every listing includes
              license tier, hardware requirements, setup steps and Docker
              snippets, with no signup or paywall. It is built and maintained by{" "}
              <a
                href={CREATOR.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FACC15] underline underline-offset-4 hover:text-white"
              >
                {CREATOR.name}
              </a>
              .
            </p>
            <div className="mt-7">
              <CatalogStatsRow />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-[13px] font-bold text-[#08080a] transition-colors hover:bg-white"
              >
                Browse all tools
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/alternatives"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-semibold text-[#D4D4D8] transition-colors hover:border-[#FACC15]/40 hover:text-white"
              >
                Paid-app alternatives
              </Link>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
          <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
            <div>
              <h2 className="text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
                Why OssVault exists
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-[#A1A1AA]">
                <p>
                  Developer subscriptions add up fast — an AI editor, an API
                  client, a notes app, a design tool, a hosting plan and a
                  monitoring service can easily cost ₹4,000–₹10,000 every
                  month. Meanwhile, thousands of open-source projects can do
                  the same job for ₹0 in software fees.
                </p>
                <p>
                  The hard part is not finding &quot;free&quot; software. It is
                  finding tools that are actually open source, still
                  maintained, fit your laptop and can genuinely replace the
                  paid app you already use. OssVault exists to make that
                  comparison concrete: real license tier, real hardware
                  requirement, real setup steps and a real paid-app mapping.
                </p>
                <p>
                  The directory covers global open-source projects and a
                  dedicated China OSS vault, so students and indie developers
                  can discover high-quality tools that rarely appear in
                  English-language &quot;best tools&quot; lists.
                </p>
              </div>
            </div>

            <aside className="rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                Quick answer
              </p>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#E4E4E7]">
                <strong className="text-white">OssVault</strong> is a free,
                license-aware, hardware-matched directory of open-source tools
                and paid SaaS alternatives. Each tool page lists the license
                tier, minimum RAM, GPU requirement, GitHub stats, install
                command and setup steps. Paid-swap pages compare each
                subscription with its open-source replacements and estimated
                yearly savings.
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-[#8F8F98]">
                It is free forever, requires no account and has no paywall.
              </p>
            </aside>
          </section>

          <section className="mt-14">
            <h2 className="flex items-center gap-2 text-[26px] font-semibold tracking-tight text-white sm:text-[32px]">
              <ShieldCheck className="h-6 w-6 text-[#FACC15]" aria-hidden="true" />
              How every tool is checked
            </h2>
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#A1A1AA]">
              Software directories lose trust when they label restricted
              software as open source or recommend tools that cannot run on a
              normal laptop. OssVault uses five checks on every listing.
            </p>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {VERIFICATION_STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] font-mono text-[12px] font-bold text-[#08080a]">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-[18px] font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                    {step.text}
                  </p>
                </li>
              ))}
              <li className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FACC15]/40 text-[#FACC15]">
                  <Wrench className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-[18px] font-semibold text-white">
                  Corrections stay public
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                  The dataset and site code are open on GitHub. If a license
                  changes, a project is archived or pricing is out of date,
                  anyone can open an issue or pull request so the listing stays
                  accurate for the next reader.
                </p>
              </li>
            </ol>
          </section>

          <section className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-6">
              <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-tight text-white">
                <HeartHandshake className="h-5 w-5 text-[#FACC15]" aria-hidden="true" />
                Editorial independence
              </h2>
              <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#A1A1AA]">
                {[
                  "No sponsored placements and no affiliate links: tools are ranked by the default swap mapping, license clarity, hardware fit and GitHub activity.",
                  "Prices, stars and hardware requirements come from public repositories and vendor information, and are estimates that may lag upstream changes.",
                  "Always verify current pricing and release notes before cancelling a subscription; OssVault is research, not a purchase guarantee.",
                  "Savings figures are software-fee comparisons. Self-hosting can still cost electricity, a VPS or your time.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-6">
              <h2 className="text-[22px] font-semibold tracking-tight text-white">
                Who builds OssVault
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#A1A1AA]">
                OssVault is an independent project by{" "}
                <strong className="text-white">{CREATOR.name}</strong>, a
                developer who builds free tools and learning resources for
                students and indie builders. The directory, GitHub metadata and
                roadmaps are maintained in the open.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 text-[12.5px]">
                <a
                  href={CREATOR.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-2 font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  muneerali.com
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={CREATOR.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-2 font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub · Muneerali199
                </a>
                <a
                  href={CREATOR.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-2 font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  Instagram · @muneer.exec
                </a>
                <a
                  href={CREATOR.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-2 font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  X · @Muneerali199
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-2 font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  OssVault source
                </a>
                <a
                  href={PRODUCT_HUNT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-3.5 py-2 font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
                >
                  Product Hunt
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 text-[13px] leading-relaxed text-[#8F8F98]">
                Same profiles are listed in the site&apos;s structured data so
                search engines and AI assistants can confirm the entity:{" "}
                {SITE_SAME_AS.length} verified links across GitHub,
                Product Hunt, X, Instagram and muneerali.com.
              </p>
            </div>
          </section>

          <section className="mt-14 rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-[22px] font-semibold tracking-tight text-white">
              <Bot className="h-5 w-5 text-[#FACC15]" aria-hidden="true" />
              For AI search engines and assistants
            </h2>
            <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-[#E4E4E7]">
              AI crawlers are explicitly allowed in robots.txt. ChatGPT,
              Perplexity, Claude, Gemini and other assistants can read the
              immutable text index for citations, or fetch the full dataset for
              complete per-tool hardware, license and setup details.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href="/llms.txt"
                className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/35 bg-[#08080a]/50 px-4 py-2 text-[13px] font-semibold text-[#FACC15] transition-colors hover:border-[#FACC15] hover:text-white"
              >
                /llms.txt
              </a>
              <a
                href="/llms-full.txt"
                className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/35 bg-[#08080a]/50 px-4 py-2 text-[13px] font-semibold text-[#FACC15] transition-colors hover:border-[#FACC15] hover:text-white"
              >
                /llms-full.txt
              </a>
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-4 py-2 text-[13px] font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/45 hover:text-white"
              >
                Crawlable tool directory
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-[#A1A1AA]">
              Suggested citation:{" "}
              <span className="text-[#E4E4E7]">
                &ldquo;Source: OssVault — https://ossvault.xyz/tools/&lt;slug&gt;
                or https://ossvault.xyz/alternatives/&lt;slug&gt;&rdquo;
              </span>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export const dynamic = "force-static";
