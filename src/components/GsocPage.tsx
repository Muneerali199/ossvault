"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  CalendarDays,
  Check,
  Code2,
  FileText,
  GitBranch,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  Rocket,
  Sparkles,
  Target,
  Terminal,
  Trophy,
} from "lucide-react";
import type { HardwareProfile } from "@/types/tool";
import {
  FEATURED_GSOC_TOOLS,
  GSOC_CHECKLIST,
  GSOC_FAQ,
  GSOC_KEY_DATES,
  GSOC_PHASES,
  GSOC_PROPOSAL_OUTLINE,
  GSOC_TOOL_CATEGORIES,
  GSOC_TOOLS,
  type GsocPrice,
  type GsocTool,
  type GsocToolCategory,
} from "@/data/gsoc-guide";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const JUMP_LINKS = [
  { id: "dates", label: "Key dates" },
  { id: "tools", label: "Tools" },
  { id: "guide", label: "Full guide" },
  { id: "proposal", label: "Proposal" },
];

const TOOL_COUNT = GSOC_TOOLS.length;
const FEATURED_COUNT = FEATURED_GSOC_TOOLS.length;
const FREE_COUNT = GSOC_TOOLS.filter((tool) => tool.price === "Free").length;
const PHASE_COUNT = GSOC_PHASES.length;

function priceBadgeClass(price: GsocPrice) {
  if (price === "Free") {
    return "border-[#4ADE80]/40 bg-[#4ADE80]/15 text-[#86EFAC]";
  }
  return "border-[#FACC15]/40 bg-[#FACC15]/10 text-[#FACC15]";
}

function ToolMeta({ tool }: { tool: GsocTool }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] uppercase">
      <span
        className={`rounded-full border px-2 py-0.5 font-semibold ${priceBadgeClass(tool.price)}`}
      >
        {tool.price}
      </span>
      <span className="rounded-full border border-white/[0.1] px-2 py-0.5 text-[#A1A1AA]">
        {tool.category}
      </span>
    </div>
  );
}

export function GsocPage() {
  const [hardwareProfile, setHardwareProfile] =
    useState<HardwareProfile>("8gb");
  const [activeCategory, setActiveCategory] = useState<GsocToolCategory | "All">(
    "All"
  );

  const visibleTools =
    activeCategory === "All"
      ? GSOC_TOOLS
      : GSOC_TOOLS.filter((tool) => tool.category === activeCategory);

  return (
    <div id="top" className="min-h-screen bg-[#08080a] text-white">
      <a
        href="#dates"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08080a]"
      >
        Skip to GSoC key dates
      </a>

      <Navbar
        hardwareProfile={hardwareProfile}
        onHardwareChange={setHardwareProfile}
      />

      <main>
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-[#08080a]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-70" />
            <div className="absolute -top-48 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#FACC15]/[0.1] blur-[150px]" />
            <div className="absolute bottom-[-20%] left-[-15%] h-[520px] w-[520px] rounded-full bg-[#FACC15]/[0.05] blur-[150px]" />
            <div className="zb-noise-overlay" />
            <div className="zb-display pointer-events-none absolute -right-[2vw] bottom-0 hidden text-[24vw] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.05)] sm:block">
              GSoC
            </div>
          </div>

          <div className="relative mx-auto max-w-[1180px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36 lg:pb-20">
            <div className="zb-rise-quick flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.18em] text-[#8F8F98] uppercase">
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                </span>
                Free learning vault · GSoC 2027 edition
              </span>
              <span className="hidden text-[#8F8F98] md:inline">
                Applications: 15–30 March 2027.
              </span>
              <span className="hidden items-center gap-1.5 text-[#A1A1AA] sm:flex">
                {TOOL_COUNT} tools
                <Terminal className="h-3 w-3 text-[#FACC15]" />
              </span>
            </div>

            <h1 className="zb-display mt-10 text-[clamp(2.9rem,9.2vw,8rem)] text-white sm:mt-12">
              <span className="sr-only">
                Google Summer of Code 2027 full guide with tools.
              </span>
              <span aria-hidden="true" className="block">
                <span className="zb-line">
                  <span style={{ animationDelay: "0.05s" }}>GSoC 2027.</span>
                </span>
                <span className="zb-line">
                  <span
                    style={{ animationDelay: "0.17s" }}
                    className="zb-serif text-[#FACC15]"
                  >
                    Full guide.
                  </span>
                </span>
              </span>
            </h1>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="zb-rise-quick zb-d2 lg:col-span-7">
                <p className="max-w-xl text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                  GSoC 2027 ka pura plan ek page par: official dates,{" "}
                  {TOOL_COUNT} tools with "kis liye use karein", {PHASE_COUNT}{" "}
                  phase ka step-by-step guide, proposal outline aur checklist.
                  Dec me start karo — Mar 30, 2027 (11:30 PM IST) last date hai.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {JUMP_LINKS.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-[13px] font-medium text-[#E4E4E7] transition-all duration-300 hover:border-[#FACC15]/60 hover:bg-[#FACC15]/[0.07] hover:text-[#FACC15]"
                    >
                      {link.label}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </a>
                  ))}
                  <a
                    href="https://summerofcode.withgoogle.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FACC15] px-4 text-[13px] font-bold text-[#08080a] transition-colors duration-300 hover:bg-white"
                  >
                    <Trophy className="h-3.5 w-3.5" />
                    Official GSoC site
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="zb-rise-quick zb-d3 lg:col-span-5">
                <dl className="grid grid-cols-4 gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f]/80 p-5 backdrop-blur">
                  {[
                    { value: TOOL_COUNT, label: "Tools" },
                    { value: PHASE_COUNT, label: "Phases" },
                    { value: "30 Mar", label: "Deadline" },
                    { value: "₹0", label: "To apply" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <dt className="sr-only">{stat.label}</dt>
                      <dd className="zb-display text-[28px] text-white sm:text-[32px]">
                        {stat.value}
                      </dd>
                      <dd className="mt-1 font-mono text-[9.5px] tracking-[0.12em] text-[#8F8F98] uppercase">
                        {stat.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Key dates */}
        <section
          id="dates"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <CalendarDays className="h-4 w-4" />
                01 / Official GSoC 2027 dates
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Kaunsi date kya hai — ek nazar me.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Ye dates Google ke official timeline se hain. Sab time{" "}
                <span className="font-semibold text-white">UTC</span> me hain —
                18:00 UTC ka matlab India me 11:30 PM. Final check hamesha{" "}
                <a
                  href="https://developers.google.com/open-source/gsoc/timeline"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FACC15] underline underline-offset-4 hover:text-white"
                >
                  official timeline
                </a>{" "}
                par karo.
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
              {GSOC_KEY_DATES.map((item) => (
                <li
                  key={item.date}
                  className={`flex flex-col rounded-3xl border p-5 ${
                    item.urgent
                      ? "border-[#FACC15]/45 bg-[#FACC15]/[0.06]"
                      : "border-white/[0.08] bg-[#0c0c0f]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                      {item.date}
                    </span>
                    {item.done && (
                      <span className="rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-[#86EFAC] uppercase">
                        Done
                      </span>
                    )}
                    {item.urgent && (
                      <span className="rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-[#FACC15] uppercase">
                        Important
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-[17px] font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Tools */}
        <section
          id="tools"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Trophy className="h-4 w-4" />
                02 / Start here · {FEATURED_COUNT} must-have tools
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ye {FEATURED_COUNT} tools sabse pehle set karo.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Har tool ke saath likha hai ki wo kis kaam aata hai. Issue
                dhoondhne se lekar proposal bhejne tak — sab cover hai.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {FEATURED_GSOC_TOOLS.map((tool, index) => (
                <article
                  key={tool.slug}
                  className="group flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                        Pick {String(index + 1).padStart(2, "0")} /{" "}
                        {String(FEATURED_COUNT).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {tool.name}
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.07] text-[#FACC15]">
                      {tool.category === "Find issues" ? (
                        <Target className="h-5 w-5" />
                      ) : tool.category === "AI coding help" ? (
                        <Bot className="h-5 w-5" />
                      ) : (
                        <Terminal className="h-5 w-5" />
                      )}
                    </span>
                  </div>

                  <p className="mt-3 text-[14.5px] font-medium leading-snug text-[#E4E4E7]">
                    {tool.tagline}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                    {tool.what}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <ToolMeta tool={tool} />
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/[0.07] bg-[#08080a] p-3.5">
                    <p className="font-mono text-[10px] tracking-[0.12em] text-[#FACC15] uppercase">
                      Kis liye use karein
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#E4E4E7]">
                      {tool.useFor}
                    </p>
                  </div>

                  <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-[#08080a] p-3.5">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                    <p className="text-[12.5px] leading-relaxed text-[#A1A1AA]">
                      <span className="font-semibold text-white">Tip: </span>
                      {tool.tip}
                      <span className="mt-1 block font-mono text-[10px] tracking-[0.06em] text-[#8F8F98] uppercase">
                        {tool.priceNote}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-end">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${tool.name}`}
                      className="group/open inline-flex items-center justify-between gap-2 rounded-full bg-[#FACC15] px-4 py-2.5 text-[13px] font-bold text-[#08080a] transition-colors hover:bg-white"
                    >
                      Open tool
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/open:translate-x-0.5 group-hover/open:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* All tools */}
            <div className="mt-16 max-w-2xl sm:mt-20">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Layers className="h-4 w-4" />
                All {TOOL_COUNT} tools
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Apna stage choose karo, tool kholo.
              </h2>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                aria-pressed={activeCategory === "All"}
                className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                  activeCategory === "All"
                    ? "border-[#FACC15] bg-[#FACC15] text-[#08080a]"
                    : "border-white/[0.12] bg-white/[0.03] text-[#A1A1AA] hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                }`}
              >
                All · {TOOL_COUNT}
              </button>
              {GSOC_TOOL_CATEGORIES.map((category) => {
                const count = GSOC_TOOLS.filter(
                  (tool) => tool.category === category
                ).length;
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                      active
                        ? "border-[#FACC15] bg-[#FACC15] text-[#08080a]"
                        : "border-white/[0.12] bg-white/[0.03] text-[#A1A1AA] hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                    }`}
                  >
                    {category} · {count}
                  </button>
                );
              })}
            </div>

            <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
              Showing {visibleTools.length} of {TOOL_COUNT} tools · {FREE_COUNT}{" "}
              fully free
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleTools.map((tool) => (
                <a
                  key={tool.slug}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${tool.name} (opens in a new tab)`}
                  className="group flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/45 hover:bg-[#101014]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-[#FACC15]">
                      {tool.name}
                    </h3>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {tool.tagline}
                  </p>
                  <div className="mt-4">
                    <ToolMeta tool={tool} />
                  </div>
                  <div className="mt-4 flex flex-1 flex-col justify-end">
                    <p className="border-l-2 border-[#FACC15]/50 pl-3 text-[12.5px] leading-relaxed text-[#D4D4D8]">
                      <span className="font-semibold text-white">
                        Use for:{" "}
                      </span>
                      {tool.useFor}
                    </p>
                    <p className="mt-3 font-mono text-[10px] tracking-[0.06em] text-[#8F8F98]">
                      {tool.priceNote}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {visibleTools.length === 0 && (
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-6 text-sm text-[#A1A1AA]">
                No tools in this category yet. Try “All”.
              </div>
            )}
          </div>
        </section>

        {/* Full guide */}
        <section
          id="guide"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <ListChecks className="h-4 w-4" />
                03 / Full GSoC 2027 guide
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Start se selection tak: {PHASE_COUNT} phases.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Ek phase = ek time window. Jo phase chal raha hai, wahi karo.
                Sab kuch karne ki koshish mat karo.
              </p>
            </div>

            <ol className="mt-10 space-y-4">
              {GSOC_PHASES.map((phase) => (
                <li
                  key={phase.step}
                  className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FACC15]/30 font-mono text-[11px] tracking-[0.14em] text-[#FACC15]">
                        {phase.step}
                      </span>
                      <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                        {phase.window}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {phase.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                        {phase.goal}
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <ul className="space-y-2.5">
                        {phase.actions.map((action) => (
                          <li
                            key={action}
                            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#D4D4D8]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                            <span>{action}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#FACC15]/20 bg-[#FACC15]/[0.05] p-3.5">
                        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                        <p className="text-[12.5px] leading-relaxed text-[#E4E4E7]">
                          <span className="font-semibold text-white">Tip: </span>
                          {phase.tip}
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Proposal + checklist */}
        <section
          id="proposal"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <FileText className="h-4 w-4" />
                04 / Proposal aur checklist
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Proposal aisa likho ki mentor haan bole.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Org ka apna template ho to wahi use karo. Nahi to ye outline
                follow karo. Har section me clear aur short likho.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6 lg:col-span-7">
                <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                  <FileText className="h-3.5 w-3.5" />
                  Proposal outline
                </p>
                <ol className="mt-4 space-y-3">
                  {GSOC_PROPOSAL_OUTLINE.map((row, index) => (
                    <li
                      key={row.section}
                      className="border-b border-white/[0.06] pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <span className="flex items-start gap-2.5 text-[13.5px] font-semibold text-white">
                          <span className="mt-0.5 font-mono text-[10px] text-[#FACC15]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {row.section}
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-[#8F8F98]">
                          {row.words}
                        </span>
                      </div>
                      <p className="mt-1 pl-7 text-[12.5px] leading-relaxed text-[#A1A1AA]">
                        {row.what}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-5">
                <div className="rounded-3xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5 sm:p-6">
                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Target className="h-3.5 w-3.5" />
                    Rules yaad rakho
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {[
                      "Max 2 proposals per person; only 1 can be accepted (GSoC 2027 rules).",
                      "Proposal org ki idea list se ho ya na ho — par org ke project se match kare.",
                      "Deadline: Mar 30, 2027, 18:00 UTC = 11:30 PM IST. Mar 28 tak submit karo.",
                      "Eligibility: 18+, student ya open-source beginner, apne country me work allowed.",
                      "Google account + payment/tax details ready rakho. Tax docs due Jun 30, 2027.",
                    ].map((rule) => (
                      <li
                        key={rule}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#E4E4E7]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6">
                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Code2 className="h-3.5 w-3.5" />
                    JSON endpoint
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    Ye page ka pura data ek API se bhi milta hai — tools, dates,
                    phases, proposal outline aur FAQ.
                  </p>
                  <a
                    href="/api/gsoc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 flex items-center justify-between gap-2 rounded-2xl border border-white/[0.1] bg-[#08080a] px-3.5 py-2.5 font-mono text-[12px] text-[#FACC15] transition-colors hover:border-[#FACC15]/60"
                  >
                    GET /api/gsoc
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {GSOC_CHECKLIST.map((group) => (
                <div
                  key={group.title}
                  className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-white">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#8F8F98] uppercase">
                      {group.window}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#D4D4D8]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#4ADE80]/50 bg-[#4ADE80]/10">
                          <Check className="h-3 w-3 text-[#4ADE80]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ + CTA */}
        <section
          id="faq"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <HelpCircle className="h-4 w-4" />
                  05 / Common questions
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  GSoC 2027 FAQ.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Short answers. Full rules Google ki official rules page par
                  hain.
                </p>

                <div className="mt-8 rounded-3xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5 sm:p-6">
                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Rocket className="h-3.5 w-3.5" />
                    Aaj kya karo
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#E4E4E7]">
                    Aaj hi 3 kaam karo: First Contributions par ek PR practice
                    karo, GSoC 2026 org list se 6 org shortlist karo, aur ek
                    repo locally build karo. Feb 18 ke baad time tez chalega.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <a
                      href="/git"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors hover:bg-white"
                    >
                      <GitBranch className="h-4 w-4" />
                      Git & GitHub guide
                    </a>
                    <a
                      href="/learn"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                    >
                      <BookOpen className="h-4 w-4" />
                      Free courses
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a
                      href="#tools"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                    >
                      <Sparkles className="h-4 w-4" />
                      Tools
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-7">
                {GSOC_FAQ.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 open:border-[#FACC15]/35"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-semibold text-white [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.12] text-[#FACC15] transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
