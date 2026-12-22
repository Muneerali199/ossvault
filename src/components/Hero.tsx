"use client";

import { useEffect, useMemo, useRef } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import type { HardwareProfile, OssTool, PaidSaasTool } from "@/types/tool";
import {
  ALL_OSS_TOOLS,
  ALL_PAID_SAAS,
  CHINA_VAULT_COUNT,
  EIGHT_GB_OK_COUNT,
  HERO_PAID_SAAS,
  getDefaultSwapForPaid,
} from "@/data/tools";
import { cn, formatInr } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { GITHUB_URL, SHOW_GITHUB } from "@/lib/site-flags";
import { RollingCounter } from "./RollingCounter";

interface HeroProps {
  hardwareProfile: HardwareProfile;
  receiptItems: Array<{ paid: PaidSaasTool; swap: OssTool }>;
  selectedPaidSlugs: string[];
  onTogglePaid: (slug: string) => void;
  monthlySavings: number;
  annualSavings: number;
  onJumpToStackBuilder: () => void;
  onJumpToDirectory: () => void;
}

const HARDWARE_LABELS: Record<HardwareProfile, string> = {
  "8gb": "8GB RAM",
  "16gb": "16GB Mac",
  gpu: "Dedicated GPU",
};

export function Hero({
  hardwareProfile,
  receiptItems,
  selectedPaidSlugs,
  onTogglePaid,
  monthlySavings,
  annualSavings,
  onJumpToStackBuilder,
  onJumpToDirectory,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const spot = spotRef.current;
    if (!section || !spot) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let raf = 0;
    let mx = 0;
    let my = 0;

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          spot.style.setProperty("--mx", `${mx}px`);
          spot.style.setProperty("--my", `${my}px`);
        });
      }
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const swapByPaid = useMemo(
    () => new Map(receiptItems.map((item) => [item.paid.slug, item.swap])),
    [receiptItems]
  );

  const activeFeaturedCount = HERO_PAID_SAAS.filter((p) =>
    selectedPaidSlugs.includes(p.slug)
  ).length;

  const hasSavings = monthlySavings > 0;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate overflow-hidden bg-[#08080a]"
    >
      {/* ---------- Backdrop ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#08080a]" />
        <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-70" />
        <div className="absolute -top-48 right-[-12%] h-[640px] w-[640px] rounded-full bg-[#FACC15]/[0.1] blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-15%] h-[540px] w-[540px] rounded-full bg-[#FACC15]/[0.05] blur-[150px]" />
        <div
          ref={spotRef}
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(560px circle at var(--mx, 72%) var(--my, 18%), rgba(250,204,21,0.085), transparent 65%)",
          }}
        />
        <div className="zb-noise-overlay" />
        <div className="zb-display absolute -right-[2vw] bottom-[6vw] hidden text-[30vw] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.05)] sm:block">
          ₹0
        </div>
      </div>

      <div className="relative mx-auto max-w-[1180px] px-4 pt-28 sm:px-6 sm:pt-32 lg:pt-36">
        {/* ---------- Meta strip ---------- */}
        <div className="zb-rise-quick flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase sm:gap-4 sm:tracking-[0.18em]">
          <span className="flex min-w-0 items-center gap-2">
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            </span>
            <span className="truncate">
              {ALL_OSS_TOOLS.length} tools
              <span className="hidden sm:inline">
                 · {CHINA_VAULT_COUNT} China gems
              </span>
              <span className="hidden lg:inline"> · updated nightly</span>
            </span>
          </span>
          {SHOW_GITHUB ? (
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("click_contribute_github", { location: "hero" })
              }
              aria-label="Wanna contribute? Star or send a PR on GitHub"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/[0.08] py-1 pr-3 pl-1 font-mono text-[10px] font-bold tracking-[0.1em] text-white uppercase shadow-[0_0_26px_-12px_rgba(250,204,21,0.85)] transition-all duration-300 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#08080a]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FACC15] text-[#08080a] transition-colors duration-300 group-hover:bg-[#08080a] group-hover:text-[#FACC15]">
                <Github className="h-3.5 w-3.5" />
              </span>
              <span>Wanna contribute?</span>
              <span className="hidden text-[#FACC15] transition-colors duration-300 group-hover:text-[#08080a] md:inline">
                Star or send a PR
              </span>
              <span className="relative hidden h-1.5 w-1.5 sm:flex">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              </span>
              <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ) : (
            <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#8F8F98] uppercase md:inline">
              No trials. No seats. No bills.
            </span>
          )}
        </div>

        {/* ---------- Headline ---------- */}
        <div className="relative mt-9 sm:mt-12">
          <h1 className="zb-display text-[clamp(3.5rem,13vw,11.25rem)] text-white">
            <span className="sr-only">Kill your SaaS tax.</span>
            <span aria-hidden="true" className="block">
              <span className="zb-line">
                <span style={{ animationDelay: "0.05s" }}>Kill your</span>
              </span>
              <span className="zb-line">
                <span
                  style={{ animationDelay: "0.17s" }}
                  className="flex flex-wrap items-baseline gap-x-[0.13em]"
                >
                  <span className="zb-serif text-[#FACC15]">SaaS</span>
                  <span>
                    tax<span className="text-[#FACC15]">.</span>
                  </span>
                </span>
              </span>
            </span>
          </h1>

          {/* Rotating seal */}
          <div
            aria-hidden="true"
            className="zb-rise-quick zb-d4 absolute right-0 bottom-1 hidden h-[118px] w-[118px] items-center justify-center md:flex xl:h-[148px] xl:w-[148px]"
          >
            <svg
              viewBox="0 0 100 100"
              className="zb-spin-slow absolute inset-0 h-full w-full"
            >
              <defs>
                <path
                  id="zb-seal-path"
                  d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                />
              </defs>
              <text className="fill-white/65 font-mono text-[8px] tracking-[1.5px] uppercase">
                <textPath href="#zb-seal-path" startOffset="0">
                  Zero monthly bills · Open source ·
                </textPath>
              </text>
            </svg>
            <div className="flex h-[74px] w-[74px] flex-col items-center justify-center rounded-full bg-[#FACC15] text-[#08080a] shadow-[0_0_50px_-8px_rgba(250,204,21,0.6)] xl:h-[92px] xl:w-[92px]">
              <span className="zb-display text-[28px] xl:text-[36px]">₹0</span>
              <span className="font-mono text-[8px] font-semibold tracking-[0.18em] uppercase opacity-70">
                / month
              </span>
            </div>
          </div>
        </div>

        {/* ---------- Main grid ---------- */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-8">
          {/* Left: copy + controls */}
          <div className="zb-rise-quick zb-d2 lg:col-span-6">
            <p className="max-w-[30rem] text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
              Own the stack you ship on. OssVault swaps every paid tool you use
              for an open-source one that runs on your laptop, then exports the
              whole thing as one file you start with a single command.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", {
                    label: "build_my_stack",
                    location: "hero",
                  });
                  onJumpToStackBuilder();
                }}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#FACC15] pr-2 pl-6 text-sm font-bold text-[#08080a] shadow-[0_14px_40px_-14px_rgba(250,204,21,0.7)] transition-all duration-300 hover:bg-white active:scale-[0.98]"
              >
                <span>Build my stack</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#08080a] text-[#FACC15] transition-transform duration-500 group-hover:-rotate-45 group-hover:scale-105">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  trackEvent("cta_click", {
                    label: "browse_tools",
                    location: "hero",
                  });
                  onJumpToDirectory();
                }}
                className="group inline-flex h-14 items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.02] px-6 text-sm font-medium text-white transition-all duration-300 hover:border-[#FACC15]/60 hover:bg-[#FACC15]/[0.06] hover:text-[#FACC15]"
              >
                Browse {ALL_OSS_TOOLS.length} tools
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#8F8F98]">
              {["No signup", "License-honest swaps", "Runs on 8GB"].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-[#FACC15]" />
                  {item}
                </span>
              ))}
            </div>

            {/* Interactive paid-tool pills */}
            <div className="mt-9">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
                  Tick what you pay for
                </span>
                <span className="font-mono text-[10px] text-[#8F8F98] tabular-nums">
                  {activeFeaturedCount}/{HERO_PAID_SAAS.length} on · receipt updates live
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {HERO_PAID_SAAS.map((paid) => {
                  const active = selectedPaidSlugs.includes(paid.slug);
                  return (
                    <button
                      key={paid.slug}
                      type="button"
                      onClick={() => {
                        trackEvent("toggle_paid_tool", {
                          tool: paid.slug,
                          active: !active,
                          location: "hero",
                        });
                        onTogglePaid(paid.slug);
                      }}
                      aria-pressed={active}
                      className={cn(
                        "group flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-medium transition-all duration-300 active:scale-95",
                        active
                          ? "border-[#FACC15]/60 bg-[#FACC15]/[0.09] text-white shadow-[0_0_26px_-10px_rgba(250,204,21,0.7)]"
                          : "border-white/[0.1] bg-white/[0.02] text-[#8F8F98] hover:border-white/25 hover:text-white"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300",
                          active
                            ? "scale-100 border-[#FACC15] bg-[#FACC15] text-[#08080a]"
                            : "border-white/20 text-transparent group-hover:border-white/40"
                        )}
                      >
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{paid.name}</span>
                      <span
                        className={cn(
                          "font-mono text-[11px] tabular-nums transition-colors",
                          active
                            ? "text-[#FACC15]"
                            : "text-[#8F8F98] line-through decoration-white/20"
                        )}
                      >
                        {formatInr(paid.monthlyCostInr)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stats */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              {[
                { value: ALL_OSS_TOOLS.length, label: "Open-source tools" },
                { value: CHINA_VAULT_COUNT, label: "China OSS gems" },
                { value: EIGHT_GB_OK_COUNT, label: "Fit an 8GB laptop" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="zb-display text-[32px] text-white sm:text-[38px]">
                    {stat.value}
                  </dd>
                  <dd className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right: paper receipt */}
          <div className="zb-rise-quick zb-d3 relative lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto w-full max-w-[430px]">
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-[40px] bg-[#FACC15]/[0.14] blur-3xl"
              />

              {/* Live chip */}
              <div className="absolute -top-4 -left-2 z-20 flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0d0d10] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white uppercase shadow-[0_12px_30px_-10px_rgba(0,0,0,0.9)] sm:-left-5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                </span>
                Live savings
              </div>

              <div className="zb-float relative">
                <div className="zb-zigzag" aria-hidden="true" />
                <div className="relative bg-[#f3efe2] px-5 pt-5 pb-6 text-[#0b0b0c] shadow-[0_40px_80px_-24px_rgba(0,0,0,0.9)] sm:px-6">
                  {/* Receipt head */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] font-bold tracking-[0.22em] uppercase">
                        OssVault
                      </div>
                      <div className="mt-1 font-mono text-[10px] tracking-[0.14em] text-black/65 uppercase">
                        Savings receipt
                      </div>
                    </div>
                    <div className="text-right font-mono text-[10px] leading-relaxed text-black/65 uppercase">
                      <div>No. 0042</div>
                      <div>22 Dec 2026</div>
                    </div>
                  </div>

                  <div className="my-3.5 border-t border-dashed border-black/25" />

                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-black/65 uppercase">
                    <span>Laptop · {HARDWARE_LABELS[hardwareProfile]}</span>
                    <span className="tabular-nums">
                      {activeFeaturedCount}/{HERO_PAID_SAAS.length} swapped
                    </span>
                  </div>

                  <div className="my-3.5 border-t border-dashed border-black/25" />

                  {/* Line items */}
                  <ul className="font-mono">
                    {HERO_PAID_SAAS.map((paid) => {
                      const active = selectedPaidSlugs.includes(paid.slug);
                      const swap =
                        swapByPaid.get(paid.slug) ?? getDefaultSwapForPaid(paid);
                      return (
                        <li
                          key={paid.slug}
                          className="flex items-start justify-between gap-3 border-b border-dashed border-black/10 py-[7px] last:border-0"
                        >
                          <div className="min-w-0">
                            <div
                              className={cn(
                                "truncate text-[12px] font-bold tracking-tight transition-colors duration-300",
                                active ? "text-black" : "text-black/50"
                              )}
                            >
                              <span
                                className={cn(
                                  active &&
                                    "line-through decoration-[1.5px] decoration-black/70"
                                )}
                              >
                                {paid.name}
                              </span>
                            </div>
                            <div
                              className={cn(
                                "mt-0.5 flex items-center gap-1.5 text-[10.5px] transition-colors duration-300",
                                active ? "text-black/70" : "text-black/45"
                              )}
                            >
                              <span aria-hidden="true">↳</span>
                              <span className="truncate">
                                {swap?.name ?? "Open-source swap"}
                              </span>
                              {active ? (
                                <span className="shrink-0 rounded-[3px] bg-[#FACC15] px-1 text-[9px] font-bold tracking-wide text-black">
                                  FREE
                                </span>
                              ) : (
                                <span className="shrink-0">still paying</span>
                              )}
                            </div>
                          </div>
                          <div className="shrink-0 text-right tabular-nums">
                            <div
                              className={cn(
                                "text-[12px] font-bold transition-colors duration-300",
                                active
                                  ? "text-black/55 line-through decoration-black/50"
                                  : "text-black/65"
                              )}
                            >
                              {formatInr(paid.monthlyCostInr)}
                            </div>
                            <div
                              className={cn(
                                "text-[10.5px] font-bold transition-colors duration-300",
                                active ? "text-black" : "text-black/45"
                              )}
                            >
                              {active ? "₹0" : "—"}
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Totals */}
                  <div className="mt-3 border-t-2 border-dashed border-black/30 pt-3.5">
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="tracking-[0.12em] text-black/65 uppercase">
                        Monthly burn
                      </span>
                      <span className="flex items-center gap-2 font-bold tabular-nums">
                        <span
                          className={cn(
                            "text-black/55",
                            hasSavings && "line-through decoration-black/50"
                          )}
                        >
                          {formatInr(monthlySavings)}
                        </span>
                        <span className="text-black">→ ₹0</span>
                      </span>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-black/65 uppercase">
                          You keep / year
                        </div>
                        <div className="-ml-1 mt-1.5 inline-block -rotate-1 bg-[#FACC15] px-2 pt-0.5 pb-1.5 text-[clamp(2rem,4vw,2.7rem)] leading-none font-black tracking-[-0.04em] text-black tabular-nums">
                          <RollingCounter value={annualSavings} />
                        </div>
                      </div>
                      <div className="pb-1 text-right font-mono text-[10px] leading-relaxed text-black/65">
                        <div>vs paying retail</div>
                        <div className="font-bold text-black">
                          {hasSavings ? "100% saved" : "tick a tool"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Barcode */}
                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="h-9 flex-1 opacity-80"
                      style={{
                        backgroundImage:
                          "repeating-linear-gradient(90deg,#0a0a0a 0 2px,transparent 2px 4px,#0a0a0a 4px 5px,transparent 5px 8px,#0a0a0a 8px 11px,transparent 11px 13px)",
                      }}
                    />
                    <div className="text-right font-mono text-[9px] leading-tight tracking-[0.14em] text-black/65 uppercase">
                      ZER0-B1LL
                      <br />
                      2026
                    </div>
                  </div>

                  {/* Stamp */}
                  <div
                    aria-hidden="true"
                    className="zb-stamp pointer-events-none absolute -bottom-4 -left-3 z-20 -rotate-[8deg] rounded-md border-2 border-[#FACC15] bg-[#0a0a0a] px-3 py-1.5 text-center font-mono text-[10px] leading-tight font-bold tracking-[0.16em] text-[#FACC15] uppercase shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)]"
                  >
                    Savings
                    <br />
                    verified
                  </div>
                </div>
                <div className="zb-zigzag zb-zigzag-b" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Paid → free ticker ---------- */}
      <div className="relative mt-16 border-y border-white/[0.08] bg-[#09090b] sm:mt-20">
        <div className="zb-marquee zb-marquee-fast">
          <div className="zb-marquee-track py-4">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center"
              >
                {HERO_PAID_SAAS.map((paid) => {
                  const swap =
                    swapByPaid.get(paid.slug) ?? getDefaultSwapForPaid(paid);
                  return (
                    <span
                      key={paid.slug}
                      className="flex items-center gap-3 px-6 font-mono text-[11px] tracking-[0.12em] uppercase"
                    >
                      <span className="text-[#8F8F98] line-through decoration-[#F87171]/70 decoration-[1.5px]">
                        {paid.name} {formatInr(paid.monthlyCostInr)}
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-[#FACC15]" />
                      <span className="font-semibold text-white">
                        {swap?.name ?? "OSS"}{" "}
                        <span className="text-[#FACC15]">₹0</span>
                      </span>
                      <span className="pl-4 text-[#FACC15]">✦</span>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
