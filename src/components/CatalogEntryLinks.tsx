import Link from "next/link";
import { ArrowRight, Bot, Layers, Repeat } from "lucide-react";
import { ALL_PAID_SAAS } from "@/data/tools";
import {
  CATALOG_STATS,
  HOME_FAQS,
} from "@/lib/catalog";
import { CategoryNav, PaidSwapCard } from "./catalog/CatalogUI";

const HUBS = [
  {
    href: "/tools",
    icon: Layers,
    kicker: "Full directory",
    title: `All ${CATALOG_STATS.tools} open-source tools`,
    description:
      "Browse every tool by category with its license tier, minimum RAM, GitHub stars, setup steps and Docker Compose snippet.",
  },
  {
    href: "/alternatives",
    icon: Repeat,
    kicker: "Paid-to-free swaps",
    title: `Alternatives to ${CATALOG_STATS.paidTools} paid apps`,
    description:
      "Pick a paid subscription and compare every mapped open-source replacement, hardware requirement and estimated yearly saving.",
  },
  {
    href: "/categories",
    icon: ArrowRight,
    kicker: "By use case",
    title: `${CATALOG_STATS.categories} tool categories`,
    description:
      "AI, agents and code, dev tools, databases, cloud, security, automation, design, video, productivity and everyday apps.",
  },
];

export function CatalogEntryLinks() {
  const featured = ALL_PAID_SAAS.filter((paid) => paid.featuredInHero);
  const popularSwaps = [
    ...featured,
    ...ALL_PAID_SAAS.filter((paid) => !paid.featuredInHero).sort(
      (a, b) => b.monthlyCostInr - a.monthlyCostInr || a.name.localeCompare(b.name)
    ),
  ].slice(0, 6);

  return (
    <section
      id="browse-vault"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#08080a] py-16 sm:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#FACC15]/[0.06] blur-[130px]" />
        <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto max-w-[1180px] px-4 sm:px-6">
        <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
          <span className="h-px w-8 bg-[#FACC15]" />
          Open-source directory
        </p>
        <h2 className="zb-display mt-5 max-w-4xl text-[clamp(2.2rem,5.5vw,4.3rem)] text-white">
          Every open-source tool &amp; paid-app swap, one page away
        </h2>
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
          OssVault is a free, license-aware, hardware-matched directory of{" "}
          {CATALOG_STATS.tools} open-source tools that replace{" "}
          {CATALOG_STATS.paidTools} paid SaaS apps. Every tool page lists the
          real license tier, minimum RAM, GitHub repo, install command, setup
          steps and a Docker Compose snippet where one exists. No signup, no
          affiliate links, no paywall.
        </p>

        <ul className="mt-8 grid list-none gap-4 p-0 md:grid-cols-3">
          {HUBS.map((hub) => {
            const Icon = hub.icon;
            return (
              <li key={hub.href}>
                <Link
                  href={hub.href}
                  className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/35 hover:bg-[#101014]"
                >
                  <span className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {hub.kicker}
                  </span>
                  <span className="mt-2 text-[20px] font-semibold tracking-tight text-white transition-colors group-hover:text-[#FACC15]">
                    {hub.title}
                  </span>
                  <span className="mt-2 text-[13.5px] leading-relaxed text-[#8F8F98]">
                    {hub.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#FACC15]">
                    Open
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-12">
          <h3 className="font-mono text-[11px] tracking-[0.18em] text-[#8F8F98] uppercase">
            Browse by category
          </h3>
          <div className="mt-4">
            <CategoryNav />
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-[24px] font-semibold tracking-tight text-white sm:text-[28px]">
                Popular paid-app swaps
              </h3>
              <p className="mt-1 text-[14px] text-[#8F8F98]">
                Start with the paid apps students pay for most — see every
                free alternative, license and RAM requirement.
              </p>
            </div>
            <Link
              href="/alternatives"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#FACC15] transition-colors hover:text-white"
            >
              All {CATALOG_STATS.paidTools} swaps
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-5 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {popularSwaps.map((paid) => (
              <li key={paid.slug}>
                <PaidSwapCard paid={paid} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div>
            <h3 className="text-[24px] font-semibold tracking-tight text-white sm:text-[28px]">
              Frequently asked questions about OssVault
            </h3>
            <div className="mt-5 space-y-4">
              {HOME_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <h4 className="text-[16px] font-semibold text-white">
                    {faq.question}
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5">
            <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
              <Bot className="h-3.5 w-3.5" aria-hidden="true" />
              For AI search &amp; assistants
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#E4E4E7]">
              ChatGPT, Perplexity, Claude, Gemini and other AI search tools can
              read the machine-friendly index to cite OssVault for open-source
              alternatives.
            </p>
            <div className="mt-4 flex flex-col gap-2 text-[13.5px]">
              <a
                href="/llms.txt"
                className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.1] bg-[#08080a]/60 px-3 py-2 text-[#FACC15] transition-colors hover:border-[#FACC15]/50"
              >
                <span>/llms.txt</span>
                <span className="font-mono text-[10px] text-[#8F8F98] uppercase">
                  concise index
                </span>
              </a>
              <a
                href="/llms-full.txt"
                className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.1] bg-[#08080a]/60 px-3 py-2 text-[#FACC15] transition-colors hover:border-[#FACC15]/50"
              >
                <span>/llms-full.txt</span>
                <span className="font-mono text-[10px] text-[#8F8F98] uppercase">
                  full dataset
                </span>
              </a>
              <Link
                href="/tools"
                className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.1] bg-[#08080a]/60 px-3 py-2 text-[#D4D4D8] transition-colors hover:border-[#FACC15]/50 hover:text-white"
              >
                <span>/tools</span>
                <span className="font-mono text-[10px] text-[#8F8F98] uppercase">
                  crawlable directory
                </span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
