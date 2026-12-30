"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Github, Instagram, Star } from "lucide-react";
import { NAV_COUNTS } from "@/data/nav-data";
import { useLenisScroll } from "./LenisProvider";
import {
  CREATOR_GITHUB_URL,
  CREATOR_INSTAGRAM_HANDLE,
  CREATOR_INSTAGRAM_URL,
  CREATOR_NAME,
  CREATOR_WEBSITE_URL,
  GITHUB_URL,
  SHOW_GITHUB,
} from "@/lib/site-flags";
import { Logo } from "./Logo";


const TICKER_WORDS = [
  "Zero bills",
  "Open source",
  "No subscriptions",
  "Own your stack",
  "Ship for ₹0",
];

function LinkButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group inline-flex items-center gap-1.5 py-1 text-left text-sm text-[#A1A1AA] transition-colors duration-200 hover:text-white"
    >
      <span className="zb-link">{children}</span>
      <ArrowUpRight className="h-3 w-3 -translate-x-1 text-[#FACC15] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </button>
  );
}

function LinkAnchor({
  children,
  href,
  external,
}: {
  children: React.ReactNode;
  href: string;
  external?: boolean;
}) {
  const cls =
    "group inline-flex items-center gap-1.5 py-1 text-sm text-[#A1A1AA] transition-colors duration-200 hover:text-white";
  const inner = (
    <>
      <span className="zb-link">{children}</span>
      <ArrowUpRight className="h-3 w-3 -translate-x-1 text-[#FACC15] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
    </>
  );
  if (!external && href.startsWith("/") && !/\.[a-z0-9]+$/i.test(href)) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className={cls}
    >
      {inner}
    </a>
  );
}

export function Footer() {
  const { scrollToId } = useLenisScroll();
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => {
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#060607]">
      {/* Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-56 left-1/2 h-[540px] w-[840px] -translate-x-1/2 rounded-full bg-[#FACC15]/[0.08] blur-[140px]" />
        <div className="zb-grid-bg zb-mask-b absolute inset-0 opacity-40" />
        <div className="zb-noise-overlay opacity-[0.03]" />
      </div>

      {/* ---------- Big CTA ---------- */}
      <div className="relative mx-auto max-w-[1180px] px-4 pt-16 pb-14 sm:px-6 sm:pt-32 sm:pb-20">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#FACC15] uppercase">
              <span className="h-px w-8 bg-[#FACC15]" />
              Your move
            </p>
            <h2 className="zb-display mt-6 text-[clamp(2.85rem,8.4vw,7.4rem)] text-white">
              <span className="block">Stop renting.</span>
              <span className="zb-serif block text-[#FACC15]">Start owning.</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#8F8F98]">
              Pick your tools, check your laptop, export one file. Your first
              bill after this is ₹0.
            </p>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => scrollToId("stack-builder")}
              className="group relative flex h-36 w-36 items-center justify-center rounded-full bg-[#FACC15] text-[#08080a] shadow-[0_20px_70px_-18px_rgba(250,204,21,0.65)] transition-all duration-500 hover:scale-105 hover:bg-white active:scale-100 sm:h-40 sm:w-40"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#FACC15]/50 transition-all duration-700 group-hover:scale-125 group-hover:opacity-0"
              />
              <span className="flex flex-col items-center gap-2">
                <span className="zb-display text-center text-[17px] leading-[0.95] tracking-[-0.03em]">
                  Build my
                  <br />
                  stack
                </span>
                <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* ---------- Giant marquee ---------- */}
      <div className="relative border-y border-white/[0.08] py-5 sm:py-7">
        <div className="zb-marquee zb-marquee-flat zb-marquee-slow">
          <div className="zb-marquee-track">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center"
              >
                {TICKER_WORDS.map((word) => (
                  <span key={word} className="flex items-center gap-7 pr-7">
                    <span className="zb-display text-[clamp(2.3rem,6.2vw,5.4rem)] whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.28)]">
                      {word}
                    </span>
                    <span className="text-[clamp(1.3rem,2.8vw,2.4rem)] text-[#FACC15]">
                      ✦
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Link grid ---------- */}
      <div className="relative mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#8F8F98]">
              Every paid tool you use has an open-source swap. OssVault finds
              them, checks your laptop, and exports one file you start with a
              single command.
            </p>
            <p className="mt-4 text-sm text-[#A1A1AA]">
              Built by{" "}
              <a
                href={CREATOR_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline decoration-[#FACC15]/50 underline-offset-4 transition-colors hover:text-[#FACC15]"
              >
                muneerali.com
              </a>{" "}
              <span className="text-[#6B6B74]">({CREATOR_NAME})</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <a
                href={CREATOR_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${CREATOR_NAME} on Instagram (${CREATOR_INSTAGRAM_HANDLE})`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#FACC15]/50 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-[#FACC15]" />
                {CREATOR_INSTAGRAM_HANDLE}
              </a>
              <a
                href={CREATOR_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${CREATOR_NAME} on GitHub (Muneerali199)`}
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#FACC15]/50 hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-[#FACC15]" />
                Muneerali199
              </a>
              {SHOW_GITHUB && (
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Star OssVault on GitHub"
                  className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-3 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                >
                  <Star className="h-3.5 w-3.5 fill-current" />
                  Star on GitHub
                </a>
              )}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              </span>
              All systems open source
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Explore
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <LinkButton onClick={() => scrollToId("stack-builder")}>
                  Stack builder
                </LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => scrollToId("oss-directory")}>
                  Tools directory
                </LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => scrollToId("projects")}>
                  Community projects
                </LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => scrollToId("bounty-board")}>
                  Requests board
                </LinkButton>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Free stuff
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <LinkAnchor href="/tools">All open-source tools</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/alternatives">Free paid-app alternatives</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/categories">Tool categories</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/about">About OssVault</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/learn">Free courses</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/games">Learn coding with games</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/gsoc">GSoC 2027 guide</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/frontend">Frontend roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/backend">Backend roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/networking">Networking roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/system-design">System design roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/oops">OOP roadmap &amp; full guide</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/product-manager">Product manager roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/ai-automation">AI automation roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/ai-ml">AI/ML roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/ai-agents">AI agents roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/ui-ux">UI/UX roadmap</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/git">Git & GitHub guide</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/ai-tools">Free AI tools</LinkAnchor>
              </li>
              <li>
                <LinkAnchor href="/llms.txt">llms.txt for AI</LinkAnchor>
              </li>
              <li>
                <LinkButton onClick={() => scrollToId("oss-directory")}>
                  China OSS vault
                </LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => scrollToId("oss-directory")}>
                  License honesty
                </LinkButton>
              </li>
              <li>
                <LinkAnchor href="https://free-for.dev/" external>
                  free-for.dev
                </LinkAnchor>
              </li>
              {SHOW_GITHUB && (
                <li>
                  <LinkAnchor href={GITHUB_URL} external>
                    Nightly GitHub sync
                  </LinkAnchor>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Connect
            </h3>
            <ul className="mt-3 space-y-2">
              <li>
                <LinkAnchor href={CREATOR_WEBSITE_URL} external>
                  muneerali.com
                </LinkAnchor>
              </li>
              <li>
                <LinkAnchor href={CREATOR_INSTAGRAM_URL} external>
                  Instagram · {CREATOR_INSTAGRAM_HANDLE}
                </LinkAnchor>
              </li>
              <li>
                <LinkAnchor href={CREATOR_GITHUB_URL} external>
                  GitHub · Muneerali199
                </LinkAnchor>
              </li>
              {SHOW_GITHUB && (
                <>
                  <li>
                    <LinkAnchor href={GITHUB_URL} external>
                      Star on GitHub
                    </LinkAnchor>
                  </li>
                  <li>
                    <LinkAnchor href={GITHUB_URL} external>
                      GitHub · OssVault source
                    </LinkAnchor>
                  </li>
                </>
              )}
              <li>
                <LinkButton onClick={() => scrollToId("bounty-board")}>
                  Request a swap
                </LinkButton>
              </li>
              <li>
                <LinkButton onClick={() => scrollToId("stack-builder")}>
                  Export a stack
                </LinkButton>
              </li>
            </ul>
            <p className="mt-6 font-mono text-[10px] leading-relaxed tracking-[0.08em] text-[#8F8F98] uppercase">
              {NAV_COUNTS.tools} tools · {NAV_COUNTS.chinaGems} China gems · ₹0
              monthly
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Giant wordmark ---------- */}
      <div className="relative select-none overflow-hidden">
        <div
          aria-hidden="true"
          className="zb-display bg-gradient-to-b from-white/[0.18] via-white/[0.07] to-transparent bg-clip-text pt-[0.06em] pb-1 text-center text-[19vw] leading-[0.8] tracking-[-0.06em] text-transparent"
        >
          OssVault
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#060607] to-transparent" />
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="relative border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-4 py-6 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>
            © 2026 OssVault · Built by{" "}
            <a
              href={CREATOR_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A1A1AA] transition-colors hover:text-[#FACC15]"
            >
              muneerali.com
            </a>
          </span>
          <span className="hidden items-center gap-3 text-[#6B6B74] lg:flex">
            <a
              href={CREATOR_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="normal-case tracking-normal text-[#8F8F98] transition-colors hover:text-[#FACC15]"
            >
              {CREATOR_INSTAGRAM_HANDLE}
            </a>
            <span>·</span>
            <a
              href={CREATOR_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="normal-case tracking-normal text-[#8F8F98] transition-colors hover:text-[#FACC15]"
            >
              github.com/Muneerali199
            </a>
          </span>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("zb:open-cookie-settings"))
              }
              className="py-2 text-[#A1A1AA] transition-colors hover:text-white"
            >
              Cookies
            </button>
            <span className="text-[#A1A1AA] tabular-nums">
              IST {clock || "--:--:--"}
            </span>
            <button
              type="button"
              onClick={() => scrollToId("top", 0)}
              aria-label="Back to top"
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] text-white transition-all duration-300 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-black"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
