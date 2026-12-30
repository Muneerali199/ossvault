"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Github,
  HardDrive,
  Menu,
  Search,
  Star,
  X,
  Zap,
} from "lucide-react";
import type { DirectoryFilter, HardwareProfile } from "@/types/tool";
import { FREE_FOR_DEV_URL } from "@/data/resources";
import {
  NAV_COUNTS,
  NAV_FREE_API_ITEMS,
  NAV_FREE_GPU_ITEMS,
  NAV_ROADMAPS,
  NAV_SWAPS,
  NAV_TOOLS,
  NAV_TRACKS,
} from "@/data/nav-data";
import { cn, formatInr } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { GITHUB_URL, SHOW_GITHUB } from "@/lib/site-flags";
import { useLenisScroll } from "./LenisProvider";
import { Logo } from "./Logo";
import { LocalEngineBadge } from "./LocalEngineBadge";

interface NavbarProps {
  home?: boolean;
  hardwareProfile?: HardwareProfile;
  onHardwareChange?: (profile: HardwareProfile) => void;
  onOpenCommandPalette?: () => void;
  selectedCount?: number;
  onJumpToReceipt?: () => void;
  onJumpToCategory?: (filter: DirectoryFilter) => void;
  onOpenToolSlug?: (slug: string) => void;
}

type MenuKey = "learn" | "ai" | "gpu" | "oss";

const HARDWARE_OPTIONS: Array<{
  id: HardwareProfile;
  label: string;
  shortLabel: string;
  icon: typeof HardDrive;
}> = [
  { id: "8gb", label: "8GB RAM", shortLabel: "8GB", icon: HardDrive },
  { id: "16gb", label: "16GB Mac", shortLabel: "16GB", icon: Cpu },
  { id: "gpu", label: "GPU", shortLabel: "GPU", icon: Zap },
];

const SECTION_LINKS = [
  { id: "stack-builder", label: "Stack builder", index: "04" },
  { id: "projects", label: "Projects", index: "05" },
];

const SECTION_IDS = [
  "stack-builder",
  "oss-directory",
  "bounty-board",
  "projects",
];


const MENU_LINKS: Array<{ key: MenuKey; label: string }> = [
  { key: "learn", label: "Learn" },
  { key: "ai", label: "Free AI" },
  { key: "gpu", label: "Free APIs" },
  { key: "oss", label: "Open Source" },
];

const AI_LOCAL_SLUGS = [
  "ollama",
  "lm-studio",
  "jan",
  "gpt4all",
  "anythingllm",
  "privategpt",
  "localai",
  "perplexica",
];

const AI_AGENT_SLUGS = [
  "continue-dev",
  "aider",
  "openhands",
  "cline",
  "opencode",
  "tabby",
];

const AI_JOBS = [
  { label: "Chat & research", note: "Perplexica, AnythingLLM" },
  { label: "Coding agents", note: "Continue, Aider, OpenCode" },
  { label: "Image & video", note: "ComfyUI" },
  { label: "Voice & audio", note: "Whisper.cpp, Kokoro TTS, ChatTTS" },
  { label: "RAG & docs", note: "Dify, RAGFlow, MinerU" },
];

const SWAP_GROUPS: Array<{ title: string; slugs: string[] }> = [
  {
    title: "Build & ship",
    slugs: [
      "cursor-pro",
      "github-copilot",
      "postman",
      "vercel-pro",
      "openai-api",
      "sentry",
      "playwright-ai",
    ],
  },
  {
    title: "Design & media",
    slugs: [
      "canva-pro",
      "adobe-photoshop",
      "adobe-illustrator",
      "adobe-premiere",
      "figma-pro",
      "sketch",
      "capcut-pro",
    ],
  },
  {
    title: "Work & office",
    slugs: [
      "notion-plus",
      "linear",
      "slack-pro",
      "zoom-pro",
      "trello",
      "miro",
      "microsoft-365",
      "google-workspace",
    ],
  },
  {
    title: "Data, growth & AI",
    slugs: [
      "datadog",
      "tableau-ai",
      "mailchimp",
      "hubspot",
      "salesforce",
      "zendesk",
      "chatgpt-plus",
      "midjourney",
    ],
  },
];

const CATEGORY_SHORTCUTS: DirectoryFilter[] = [
  "AI",
  "DevTools",
  "Automation",
  "Daily Life",
  "Database",
  "Monitoring",
  "Productivity",
  "Design & 3D",
];

const START_HERE = [
  { label: "CS50x", url: "https://cs50.harvard.edu/x/" },
  { label: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/" },
  { label: "The Odin Project", url: "https://www.theodinproject.com/" },
  { label: "Full Stack Open", url: "https://fullstackopen.com/en/" },
];

export function Navbar({
  home = false,
  hardwareProfile,
  onHardwareChange,
  onOpenCommandPalette,
  selectedCount,
  onJumpToReceipt,
  onJumpToCategory,
  onOpenToolSlug,
}: NavbarProps) {
  const { scrollToId, setLocked } = useLenisScroll();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  const scrolledRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [home]);

  useEffect(() => {
    setLocked(menuOpen);
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => {
      if (desktopQuery.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKey);
    desktopQuery.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktopQuery.removeEventListener("change", onBreakpoint);
    };
  }, [menuOpen, setLocked]);

  useEffect(() => {
    if (!openMenu) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const panel = document.getElementById(`mega-${openMenu}`);
        const focusInside = Boolean(
          panel && document.activeElement && panel.contains(document.activeElement)
        );
        setOpenMenu(null);
        if (focusInside) {
          headerRef.current
            ?.querySelector<HTMLElement>(
              `[aria-controls="mega-${openMenu}"]`
            )
            ?.focus();
        }
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => {
      if (!desktopQuery.matches) setOpenMenu(null);
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    desktopQuery.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
      desktopQuery.removeEventListener("change", onBreakpoint);
    };
  }, [openMenu]);

  useEffect(() => {
    if (!openMenu) return;
    const active = document.activeElement as HTMLElement | null;
    if (!active?.closest?.('[aria-controls^="mega-"]')) return;
    const panel = document.getElementById(`mega-${openMenu}`);
    panel?.querySelector<HTMLElement>("a, button")?.focus();
  }, [openMenu]);

  useEffect(() => {
    return () => {
      setLocked(false);
      document.body.style.overflow = "";
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, [setLocked]);

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenuNow = (key: MenuKey) => {
    clearCloseTimer();
    setOpenMenu(key);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  const closeAll = () => {
    clearCloseTimer();
    setOpenMenu(null);
    setMenuOpen(false);
    setLocked(false);
  };

  const goTo = (id: string) => {
    const wasOpen = menuOpen;
    closeAll();
    if (!home) {
      window.location.href = id === "top" ? "/" : `/#${id}`;
      return;
    }
    if (wasOpen) {
      window.setTimeout(() => scrollToId(id), 70);
    } else {
      scrollToId(id);
    }
  };

  const openPalette = () => {
    closeAll();
    trackEvent("open_search", { location: "navbar" });
    onOpenCommandPalette?.();
  };

  const openStack = () => {
    trackEvent("cta_click", { label: "my_stack", location: "navbar" });
    if (!onJumpToReceipt) {
      window.location.href = "/#stack-builder";
      return;
    }
    const wasOpen = menuOpen;
    closeAll();
    if (wasOpen) {
      window.setTimeout(() => onJumpToReceipt(), 70);
    } else {
      onJumpToReceipt();
    }
  };

  const handleCategory = (filter: DirectoryFilter) => {
    closeAll();
    if (onJumpToCategory) {
      onJumpToCategory(filter);
    } else {
      window.location.href = "/#oss-directory";
    }
  };

  const handleToolOpen = (slug: string) => {
    closeAll();
    if (onOpenToolSlug) {
      onOpenToolSlug(slug);
    } else {
      window.location.href = "/#oss-directory";
    }
  };

  /* ---------- Dropdown building blocks ---------- */

  const renderToolRow = (slug: string) => {
    const tool = NAV_TOOLS[slug];
    if (!tool) return null;
    const inner = (
      <>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] font-mono text-[10px] font-bold text-[#FACC15]">
          {tool.name.slice(0, 2).toUpperCase()}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
            <span className="truncate">{tool.name}</span>
            <span className="shrink-0 rounded border border-white/[0.08] px-1 py-px font-mono text-[9px] font-normal text-[#8F8F98]">
              {tool.licenseType}
            </span>
          </span>
          <span className="block truncate text-[11px] text-[#8F8F98]">
            {tool.tagline}
          </span>
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
      </>
    );
    const rowClass =
      "group flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors duration-200 hover:bg-white/[0.05]";

    if (onOpenToolSlug) {
      return (
        <button
          key={slug}
          type="button"
          onClick={() => handleToolOpen(slug)}
          className={rowClass}
        >
          {inner}
        </button>
      );
    }
    return (
      <a
        key={slug}
        href={tool.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeAll}
        className={rowClass}
      >
        {inner}
      </a>
    );
  };

  const renderSwapRow = (slug: string) => {
    const paid = NAV_SWAPS[slug];
    const swap = paid?.swap;
    if (!paid || !swap) return null;
    const inner = (
      <>
        <span className="min-w-0 flex-1 truncate text-[12.5px] font-medium text-white">
          {paid.paidName} <span className="text-[#8F8F98]">→</span>{" "}
          <span className="text-[#FACC15]">{swap.name}</span>
        </span>
        <span className="shrink-0 font-mono text-[10px] text-[#8F8F98] line-through decoration-[#F87171]/60">
          {formatInr(paid.monthlyCostInr)}
        </span>
      </>
    );
    const rowClass =
      "group flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors duration-200 hover:bg-white/[0.05]";

    if (onOpenToolSlug) {
      return (
        <li key={slug}>
          <button
            type="button"
            onClick={() => handleToolOpen(swap.slug)}
            className={rowClass}
          >
            {inner}
          </button>
        </li>
      );
    }
    return (
      <li key={slug}>
        <a
          href={`/learn#swap-${paid.slug}`}
          onClick={closeAll}
          className={rowClass}
        >
          {inner}
        </a>
      </li>
    );
  };

  const learnPanel = (
    <>
      <div className="grid grid-cols-12">
        <div className="col-span-7 border-r border-white/[0.07] p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Free courses by skill
            </p>
            <a
              href="/learn"
              onClick={closeAll}
              className="group inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase"
            >
              All {NAV_COUNTS.tracks} tracks
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1">
            {NAV_TRACKS.map((track, i) => (
              <a
                key={track.slug}
                href={
                  track.slug === "design"
                    ? "/ui-ux"
                    : track.slug === "frontend"
                      ? "/frontend"
                      : track.slug === "git"
                        ? "/git"
                        : `/learn#${track.slug}`
                }
                onClick={closeAll}
                className="group flex items-center justify-between gap-2 rounded-xl border border-transparent px-2.5 py-2 transition-colors duration-200 hover:border-white/[0.08] hover:bg-white/[0.04]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="font-mono text-[10px] text-[#8F8F98]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-white">
                      {track.name}
                    </span>
                    <span className="block truncate text-[11px] text-[#8F8F98]">
                      {track.courseCount} courses · {track.roadmapLabel}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
              </a>
            ))}
          </div>
        </div>

        <div className="col-span-3 border-r border-white/[0.07] p-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
            Roadmaps
          </p>
          <ul className="mt-3 space-y-0.5">
            {NAV_ROADMAPS.slice(0, 12).map((roadmap) => (
              <li key={roadmap.label}>
                <a
                  href={roadmap.url}
                  {...(roadmap.url.startsWith("/")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  onClick={closeAll}
                  className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] text-[#A1A1AA] transition-colors duration-200 hover:bg-white/[0.04] hover:text-white"
                >
                  {roadmap.label}
                  <ArrowUpRight className="h-3 w-3 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 px-2 font-mono text-[10px] text-[#8F8F98]">
            Step-by-step paths from roadmap.sh
          </p>
        </div>

        <div className="col-span-2 flex flex-col p-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
            Start here
          </p>
          <ul className="mt-3 space-y-1.5">
            {START_HERE.map((item) => (
              <li key={item.label}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeAll}
                  className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] text-[#A1A1AA] transition-colors duration-200 hover:bg-white/[0.04] hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight className="h-3 w-3 text-[#8F8F98] transition-colors group-hover:text-[#FACC15]" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/learn"
            onClick={closeAll}
            className="group mt-4 flex items-center justify-between gap-2 rounded-2xl bg-[#FACC15] px-4 py-3 text-[13px] font-bold text-[#08080a] transition-colors duration-300 hover:bg-white"
          >
            <span>
              Learning hub
              <span className="block font-mono text-[10px] font-semibold opacity-70">
                {NAV_COUNTS.freeCourses} courses · ₹0
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.02] px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase">
        <span>
          {NAV_COUNTS.tracks} skills · {NAV_COUNTS.freeCourses} free courses ·{" "}
          {NAV_COUNTS.roadmaps} roadmaps
        </span>
        <span className="text-[#FACC15]">No signup. No paywall.</span>
      </div>
    </>
  );

  const aiPanel = (
    <>
      <div className="grid grid-cols-12">
        <div className="col-span-8 border-r border-white/[0.07] p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Run AI on your laptop
            </p>
            <a
              href="/ai-tools"
              onClick={closeAll}
              className="group inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase"
            >
              All free AI tools
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1">
            {AI_LOCAL_SLUGS.map(renderToolRow)}
          </div>
          <p className="mt-4 px-2.5 font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
            AI coding agents
          </p>
          <div className="mt-1 grid grid-cols-2 gap-1">
            {AI_AGENT_SLUGS.map(renderToolRow)}
          </div>
        </div>

        <div className="col-span-4 flex flex-col p-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
            Free AI by job
          </p>
          <ul className="mt-3 space-y-1">
            {AI_JOBS.map((job) => (
              <li key={job.label}>
                <a
                  href="/ai-tools"
                  onClick={closeAll}
                  className="group block rounded-xl px-2.5 py-2 transition-colors duration-200 hover:bg-white/[0.04]"
                >
                  <span className="flex items-center justify-between text-[13px] font-semibold text-white">
                    {job.label}
                    <ArrowUpRight className="h-3 w-3 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#8F8F98]">
                    {job.note}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/learn#ai-ml"
            onClick={closeAll}
            className="group mt-4 flex items-center justify-between gap-2 rounded-2xl border border-[#FACC15]/30 bg-[#FACC15]/[0.08] px-4 py-3 text-[13px] font-bold text-white transition-colors duration-300 hover:bg-[#FACC15] hover:text-[#08080a]"
          >
            <span>
              Learn AI for free
              <span className="block font-mono text-[10px] font-semibold opacity-70">
                Kaggle · fast.ai · Hugging Face
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.02] px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase">
        <span>Local LLMs · coding agents · RAG · voice · image</span>
        <span className="text-[#FACC15]">₹0 API bills</span>
      </div>
    </>
  );

  const ossPanel = (
    <>
      <div className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
            Swap the paid tool you use
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
              Directory:
            </span>
            {CATEGORY_SHORTCUTS.map((category) =>
              onJumpToCategory ? (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategory(category)}
                  className="rounded-full border border-white/[0.1] px-2.5 py-1 text-[11px] text-[#A1A1AA] transition-colors duration-200 hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                >
                  {category}
                </button>
              ) : (
                <a
                  key={category}
                  href="/#oss-directory"
                  onClick={closeAll}
                  className="rounded-full border border-white/[0.1] px-2.5 py-1 text-[11px] text-[#A1A1AA] transition-colors duration-200 hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                >
                  {category}
                </a>
              )
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-x-4">
          {SWAP_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="px-2.5 pt-1 pb-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase">
                {group.title}
              </p>
              <ul className="space-y-0.5">{group.slugs.map(renderSwapRow)}</ul>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.02] px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase">
        <span>
          {NAV_COUNTS.paidTools} paid tools · {NAV_COUNTS.tools} open-source
          swaps · {NAV_COUNTS.chinaGems} China gems
        </span>
        <span className="flex items-center gap-4">
          <a
            href="/learn#swaps"
            onClick={closeAll}
            className="inline-flex items-center gap-1 text-[#FACC15] transition-colors hover:text-white"
          >
            All {NAV_COUNTS.paidTools} swaps
            <ArrowUpRight className="h-3 w-3" />
          </a>
          <button
            type="button"
            onClick={() => goTo("oss-directory")}
            className="inline-flex items-center gap-1 text-[#FACC15] transition-colors hover:text-white"
          >
            Directory
            <ArrowUpRight className="h-3 w-3" />
          </button>
        </span>
      </div>
    </>
  );

  const gpuPanel = (
    <>
      <div className="grid grid-cols-12">
        <div className="col-span-8 border-r border-white/[0.07] p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Free APIs · every kind
            </p>
            <a
              href="/learn#free-apis"
              onClick={closeAll}
              className="group inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase"
            >
              All {NAV_COUNTS.freeApis} free APIs
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1">
            {NAV_FREE_API_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeAll}
                className="group flex items-start justify-between gap-2 rounded-xl px-2.5 py-2 transition-colors duration-200 hover:bg-white/[0.05]"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
                    <span className="truncate">{item.name}</span>
                    <span className="shrink-0 rounded border border-[#FACC15]/25 px-1 py-px font-mono text-[9px] font-normal text-[#FACC15]">
                      {item.tag}
                    </span>
                  </span>
                  <span className="block truncate text-[11px] text-[#A1A1AA]">
                    {item.offer}
                  </span>
                </span>
                <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
              </a>
            ))}
          </div>
        </div>

        <div className="col-span-4 flex flex-col p-6">
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
            Free GPU &amp; AI compute
          </p>
          <ul className="mt-2.5 space-y-0.5">
            {NAV_FREE_GPU_ITEMS.map((item) => (
              <li key={item.name}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeAll}
                  className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 transition-colors duration-200 hover:bg-white/[0.05]"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-semibold text-white">
                      {item.name}
                    </span>
                    <span className="block truncate text-[11px] text-[#8F8F98]">
                      {item.offer}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="/learn#free-apis"
            onClick={closeAll}
            className="group mt-auto flex items-center justify-between gap-2 rounded-2xl bg-[#FACC15] px-4 py-3 text-[13px] font-bold text-[#08080a] transition-colors duration-300 hover:bg-white"
          >
            <span>
              Free API &amp; GPU library
              <span className="block font-mono text-[10px] font-semibold opacity-70">
                APIs · GPU · credits
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] bg-white/[0.02] px-6 py-3 font-mono text-[10px] tracking-[0.16em] text-[#8F8F98] uppercase">
        <span>
          Weather · maps · finance · news · search · OCR · email · CI · auth
        </span>
        <a
          href={FREE_FOR_DEV_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={closeAll}
          className="inline-flex items-center gap-1 text-[#FACC15] transition-colors hover:text-white"
        >
          Reference: free-for.dev
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </>
  );

  const menuLabel: Record<MenuKey, string> = {
    learn: "Free courses and roadmaps",
    ai: "Free AI tools",
    gpu: "Free APIs, GPU and AI compute",
    oss: "Open-source swaps",
  };

  /* ---------- Section nav item ---------- */

  const sectionNavItem = (link: (typeof SECTION_LINKS)[number]) => {
    const isActive = home && activeSection === link.id;
    const inner = (
      <>
        <span className="zb-roll">
          <span>{link.label}</span>
          <span aria-hidden="true">{link.label}</span>
        </span>
        {isActive && (
          <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#FACC15] shadow-[0_0_8px_#FACC15]" />
        )}
      </>
    );
    const cls = cn(
      "group relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200",
      isActive ? "text-white" : "text-[#A1A1AA] hover:text-white"
    );

    if (home) {
      return (
        <button
          key={link.id}
          type="button"
          onClick={() => goTo(link.id)}
          aria-current={isActive ? "true" : undefined}
          className={cls}
        >
          {inner}
        </button>
      );
    }
    return (
      <a key={link.id} href={`/#${link.id}`} className={cls}>
        {inner}
      </a>
    );
  };

  const stackCtaClass =
    "group flex h-10 items-center gap-2 rounded-full bg-[#FACC15] pr-1.5 pl-4 text-[13px] font-bold text-[#08080a] transition-all duration-300 hover:bg-white active:scale-[0.97]";
  const stackCtaInner = (
    <>
      <span className="hidden sm:inline">My stack</span>
      <span className="sm:hidden">Stack</span>
      <span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#08080a] px-2 text-[11px] font-bold text-[#FACC15] tabular-nums transition-transform duration-300 group-hover:scale-105">
        {typeof selectedCount === "number" ? (
          selectedCount
        ) : (
          <ArrowUpRight className="h-3 w-3" />
        )}
      </span>
    </>
  );

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[92px] bg-gradient-to-b from-[#08080a] via-[#08080a]/80 to-transparent"
      />
      <div
        className={cn(
          "relative z-50 mx-auto flex max-w-[1180px] items-center justify-between gap-2 rounded-full border bg-[#0b0b0e]/80 pr-2 pl-4 backdrop-blur-2xl transition-[height,background-color,border-color,box-shadow] duration-500 sm:gap-3 sm:pl-5 sm:pr-2.5",
          scrolled
            ? "h-[54px] border-white/[0.12] bg-[#0b0b0e]/90 shadow-[0_18px_50px_-18px_rgba(0,0,0,0.95)]"
            : "h-[62px] border-white/[0.08] shadow-[0_10px_40px_-24px_rgba(0,0,0,0.8)]"
        )}
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => goTo("top")}
          className="flex shrink-0 items-center gap-2"
        >
          <Logo />
          <span className="hidden rounded-full border border-white/[0.1] px-1.5 py-px font-mono text-[9px] tracking-[0.14em] text-[#8F8F98] uppercase sm:inline">
            v1.0
          </span>
        </button>

        {/* Center nav */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-0.5 lg:flex"
          onMouseLeave={scheduleClose}
        >
          {MENU_LINKS.map((item) => {
            const isOpen = openMenu === item.key;
            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => openMenuNow(item.key)}
              >
                <button
                  type="button"
                  onClick={() => {
                    clearCloseTimer();
                    setOpenMenu(isOpen ? null : item.key);
                  }}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={`mega-${item.key}`}
                  className={cn(
                    "group flex items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors duration-200",
                    isOpen || (item.key === "oss" && home && activeSection === "oss-directory")
                      ? "text-white"
                      : "text-[#A1A1AA] hover:text-white"
                  )}
                >
                  <span className="zb-roll">
                    <span>{item.label}</span>
                    <span aria-hidden="true">{item.label}</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3 w-3 transition-transform duration-300",
                      isOpen ? "rotate-180 text-[#FACC15]" : "text-[#8F8F98]"
                    )}
                  />
                </button>
              </div>
            );
          })}

          {sectionNavItem(SECTION_LINKS[0])}
          {sectionNavItem(SECTION_LINKS[1])}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LocalEngineBadge />
          {onHardwareChange && hardwareProfile && (
            <div
              role="group"
              aria-label="Laptop hardware profile"
              className="hidden items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-1 xl:flex"
            >
              {HARDWARE_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = hardwareProfile === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onHardwareChange(opt.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300",
                      active
                        ? "bg-[#FACC15] text-[#08080a] shadow-[0_0_18px_-4px_rgba(250,204,21,0.7)]"
                        : "text-[#A1A1AA] hover:text-white"
                    )}
                  >
                    <Icon className="h-3 w-3" />
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          {SHOW_GITHUB && (
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Wanna contribute? Star or send a PR on GitHub"
              title="Wanna contribute? Star or send a PR on GitHub"
              className="group hidden h-10 items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/[0.08] px-3.5 text-[13px] font-semibold text-white transition-all duration-300 hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#08080a] sm:flex"
            >
              <Github className="h-3.5 w-3.5 text-[#FACC15] transition-colors group-hover:text-[#08080a]" />
              <span className="hidden md:inline">Contribute</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
          {SHOW_GITHUB && (
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Star OssVault on GitHub"
              title="Star OssVault on GitHub"
              className="group hidden h-10 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 text-[13px] font-semibold text-[#A1A1AA] transition-all duration-300 hover:border-[#FACC15]/60 hover:text-white xl:flex"
            >
              <Star className="h-3.5 w-3.5 text-[#FACC15] transition-colors group-hover:fill-[#FACC15]" />
              <span>Star on GitHub</span>
            </a>
          )}

          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={openPalette}
              title="Search tools"
              className="group hidden h-10 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 text-[13px] text-[#A1A1AA] transition-all duration-300 hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white sm:flex"
            >
              <Search className="h-3.5 w-3.5 transition-colors group-hover:text-[#FACC15]" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden items-center rounded-md border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#8F8F98] md:inline-flex">
                ⌘K
              </kbd>
            </button>
          )}

          {onJumpToReceipt ? (
            <button type="button" onClick={openStack} className={stackCtaClass}>
              {stackCtaInner}
            </button>
          ) : (
            <a href="/#stack-builder" className={stackCtaClass}>
              {stackCtaInner}
            </a>
          )}

          <button
            type="button"
            onClick={() => {
              setOpenMenu(null);
              setMenuOpen((v) => !v);
            }}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-white transition-colors hover:border-white/20 hover:bg-white/[0.07] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* ---------- Mega dropdown panel ---------- */}
      {openMenu && (
        <div
          className="fixed inset-x-0 z-40 hidden px-3 sm:px-6 lg:block"
          style={{ top: scrolled ? 70 : 78 }}
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
        >
          <div
            id={`mega-${openMenu}`}
            role="region"
            aria-label={menuLabel[openMenu]}
            className="zb-mega-in zb-no-scrollbar mx-auto max-h-[calc(100vh-130px)] max-w-[1120px] overflow-y-auto rounded-[26px] border border-white/[0.1] bg-[#0b0b0f] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.95)]"
          >
            {openMenu === "learn" && learnPanel}
            {openMenu === "ai" && aiPanel}
            {openMenu === "gpu" && gpuPanel}
            {openMenu === "oss" && ossPanel}
          </div>
        </div>
      )}

      {/* ---------- Mobile menu ---------- */}
      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
            className="zb-backdrop-in absolute inset-0 h-full w-full cursor-default bg-black/70 backdrop-blur-md"
          />
          <div className="zb-dialog-in zb-no-scrollbar absolute inset-x-3 top-[78px] bottom-3 flex flex-col overflow-y-auto rounded-[28px] border border-white/[0.1] bg-[#0b0b0f] p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:top-[86px] sm:p-6">
            <p className="shrink-0 font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
              Menu
            </p>
            <nav aria-label="Mobile" className="mt-3 flex shrink-0 flex-col">
              {[
                {
                  label: "Learning hub",
                  note: `${NAV_COUNTS.freeCourses} free courses · roadmaps`,
                  href: "/learn",
                },
                {
                  label: "Coding games",
                  note: "Learn by playing · 22 games · guide",
                  href: "/games",
                },
                {
                  label: "GSoC 2027 guide",
                  note: "Dates · 17 tools · proposal tips",
                  href: "/gsoc",
                },
                {
                  label: "OOP roadmap & guide",
                  note: "7 playlists · SOLID · LLD",
                  href: "/oops",
                },
                {
                  label: "Free AI tools",
                  note: "Local LLMs · coding agents",
                  href: "/ai-tools",
                },
                {
                  label: "Open source swaps",
                  note: "Replace every paid tool",
                  onClick: () => goTo("oss-directory"),
                },
                {
                  label: "Stack builder",
                  note: "See what you save",
                  onClick: () => goTo("stack-builder"),
                },
                {
                  label: "Projects showcase",
                  note: "Add your project · login required",
                  onClick: () => goTo("projects"),
                },
                {
                  label: "Requests board",
                  note: "Ask for a swap",
                  onClick: () => goTo("bounty-board"),
                },
              ].map((link, i) => {
                const content = (
                  <>
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span className="font-mono text-[10px] text-[#8F8F98]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#FACC15] sm:text-2xl">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] tracking-[0.1em] text-[#8F8F98] uppercase">
                          {link.note}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                  </>
                );
                const cls =
                  "zb-item-in group flex items-center justify-between border-b border-white/[0.07] py-3 text-left sm:py-3.5";
                return link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className={cls}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    key={link.label}
                    type="button"
                    onClick={link.onClick}
                    style={{ animationDelay: `${i * 40}ms` }}
                    className={cls}
                  >
                    {content}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 shrink-0 sm:mt-5">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
                Popular roadmaps
              </p>
              <div className="zb-no-scrollbar -mx-1 mt-2 flex gap-2 overflow-x-auto px-1 pb-1">
                {SHOW_GITHUB && (
                  <>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex shrink-0 items-center gap-1 rounded-full border border-white bg-white px-3 py-1.5 text-xs font-bold text-[#08080a] transition-colors hover:bg-[#FACC15]"
                    >
                      Wanna contribute?
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={GITHUB_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMenuOpen(false)}
                      className="flex shrink-0 items-center gap-1 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-3 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                    >
                      <Star className="h-3 w-3" />
                      Star on GitHub
                    </a>
                  </>
                )}
                <a
                  href="/learn#free-apis"
                  onClick={() => setMenuOpen(false)}
                  className="flex shrink-0 items-center gap-1 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                >
                  <Zap className="h-3 w-3" />
                  Free APIs
                </a>
                <a
                  href="/learn#free-gpu"
                  onClick={() => setMenuOpen(false)}
                  className="flex shrink-0 items-center gap-1 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/[0.08] px-3 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                >
                  <Zap className="h-3 w-3" />
                  Free GPU
                </a>
                {NAV_ROADMAPS.slice(0, 11).map((roadmap) => (
                  <a
                    key={roadmap.label}
                    href={roadmap.url}
                    {...(roadmap.url.startsWith("/")
                      ? {}
                      : { target: "_blank", rel: "noopener noreferrer" })}
                    onClick={() => setMenuOpen(false)}
                    className="flex shrink-0 items-center gap-1 rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                  >
                    {roadmap.label}
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>

            {onHardwareChange && hardwareProfile && (
              <div className="mt-4 shrink-0 sm:mt-5">
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#8F8F98] uppercase">
                  My laptop
                </p>
                <div
                  role="group"
                  aria-label="Laptop hardware profile"
                  className="mt-2 grid grid-cols-3 gap-2"
                >
                  {HARDWARE_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = hardwareProfile === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onHardwareChange(opt.id)}
                        aria-pressed={active}
                        className={cn(
                          "flex h-11 items-center justify-center gap-1.5 rounded-full border text-xs font-semibold transition-colors",
                          active
                            ? "border-[#FACC15] bg-[#FACC15] text-[#08080a]"
                            : "border-white/[0.1] bg-white/[0.03] text-[#A1A1AA]"
                        )}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {opt.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-auto flex shrink-0 flex-col gap-2 pt-4 sm:flex-row sm:pt-6">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  onClick={openPalette}
                  className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] text-sm font-medium text-white transition-colors hover:border-white/25 sm:flex-1"
                >
                  <Search className="h-4 w-4" />
                  Search tools
                </button>
              )}
              <button
                type="button"
                onClick={openStack}
                className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#FACC15] text-sm font-bold text-[#08080a] transition-colors hover:bg-white sm:flex-1"
              >
                My stack
                {typeof selectedCount === "number" && (
                  <span className="rounded-full bg-[#08080a] px-2 py-0.5 text-[11px] font-bold text-[#FACC15] tabular-nums">
                    {selectedCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
