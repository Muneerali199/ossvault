"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Cpu,
  GraduationCap,
  Layers,
  Map,
  Play,
  Search,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import type { HardwareProfile, OssTool } from "@/types/tool";
import {
  ALL_OSS_TOOLS,
  ALL_PAID_SAAS,
  getDefaultSwapForPaid,
} from "@/data/tools";
import {
  FREE_API_SHELF,
  FREE_COURSE_COUNT,
  FREE_FOR_DEV_URL,
  FREE_GPU_SHELF,
  RESOURCE_COUNT,
  RESOURCE_SHELVES,
  ROADMAPS,
  SKILL_TRACKS,
  type ResourceItem,
  type SkillTrack,
} from "@/data/resources";
import { cn, formatInr, matchesHardware } from "@/lib/utils";
import { useLenisScroll } from "./LenisProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const ToolDrawer = dynamic(
  () => import("./ToolDrawer").then((m) => m.ToolDrawer),
  { ssr: false }
);
const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

const FREE_AI_TOOLS = ALL_OSS_TOOLS.filter(
  (tool) =>
    tool.category === "AI" ||
    tool.category === "Agents & Code" ||
    ["comfyui", "whisper-cpp", "kokoro-tts", "chattts", "mineru", "midscene"].includes(
      tool.slug
    )
)
  .filter(
    (tool, index, arr) => arr.findIndex((t) => t.slug === tool.slug) === index
  )
  .sort((a, b) => b.githubStars - a.githubStars)
  .slice(0, 12);

const JUMP_LINKS = [
  { id: "tracks", label: "Skill tracks" },
  { id: "roadmaps", label: "Roadmaps" },
  { id: "free-apis", label: "Free APIs" },
  { id: "free-gpu", label: "Free GPU" },
  { id: "ai", label: "Free AI tools" },
  { id: "shelves", label: "More free stuff" },
  { id: "swaps", label: "Open-source swaps" },
];

const SHELF_ORDER = [
  "agent-skills",
  "free-ai-apis",
  "free-hosting",
  "free-dev-tools",
  "student-perks",
  "interview-prep",
  "design-assets",
  "datasets",
  "books",
];

const OTHER_SHELVES = SHELF_ORDER.map((slug) =>
  RESOURCE_SHELVES.find((shelf) => shelf.slug === slug)
).filter((shelf): shelf is (typeof RESOURCE_SHELVES)[number] =>
  Boolean(shelf)
);

function ResourceCard({ item }: { item: ResourceItem }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/45 hover:bg-[#101014]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
            {item.by}
          </span>
          <h3 className="mt-0.5 text-[15px] font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-[#FACC15]">
            {item.name}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-[#FACC15]/25 bg-[#FACC15]/[0.07] px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] text-[#FACC15] uppercase">
          {item.tag}
        </span>
      </div>
      <p className="mt-2 text-[13px] font-medium text-white/90">{item.offer}</p>
      <p className="mt-1 flex-1 text-[12.5px] leading-relaxed text-[#8F8F98]">
        {item.note}
      </p>
      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#FACC15]">
        Open
        <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  );
}

export function LearnPage() {
  const [hardwareProfile, setHardwareProfile] = useState<HardwareProfile>("8gb");
  const [activeTool, setActiveTool] = useState<OssTool | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeShelf, setActiveShelf] = useState("free-ai-apis");
  const [showAllSwaps, setShowAllSwaps] = useState(false);
  const [expandedTracks, setExpandedTracks] = useState<Record<string, boolean>>({});
  const { scrollToId } = useLenisScroll();
  const currentShelf =
    OTHER_SHELVES.find((shelf) => shelf.slug === activeShelf) ?? OTHER_SHELVES[0];

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SKILL_TRACKS;
    return SKILL_TRACKS.map((track) => {
      const trackHit = `${track.name} ${track.tagline}`
        .toLowerCase()
        .includes(q);
      const courses = trackHit
        ? track.courses
        : track.courses.filter((course) => {
            const kind = /youtube\.com|youtu\.be/.test(course.url)
              ? " youtube video playlist"
              : "";
            return `${course.title} ${course.by} ${course.level}${course.cert ? ` ${course.cert}` : ""}${kind}`
              .toLowerCase()
              .includes(q);
          });
      return courses.length ? { ...track, courses } : null;
    }).filter((t): t is SkillTrack => Boolean(t));
  }, [query]);

  const visibleSwaps = showAllSwaps ? ALL_PAID_SAAS : ALL_PAID_SAAS.slice(0, 18);
  const TRACK_COURSE_PREVIEW = 5;

  const jumpTo = (id: string) => {
    scrollToId(id);
  };

  return (
    <div id="top" className="min-h-screen bg-[#08080a] text-white">
      <a
        href="#tracks"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08080a]"
      >
        Skip to skill tracks
      </a>

      <Navbar
        hardwareProfile={hardwareProfile}
        onHardwareChange={setHardwareProfile}
        onOpenCommandPalette={() => setCmdOpen(true)}
      />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="relative isolate overflow-hidden bg-[#08080a]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-70" />
            <div className="absolute -top-48 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#FACC15]/[0.1] blur-[150px]" />
            <div className="absolute bottom-[-20%] left-[-15%] h-[520px] w-[520px] rounded-full bg-[#FACC15]/[0.05] blur-[150px]" />
            <div className="zb-noise-overlay" />
            <div className="zb-display absolute -right-[2vw] bottom-0 hidden text-[28vw] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.05)] sm:block">
              ₹0
            </div>
          </div>

          <div className="relative mx-auto max-w-[1180px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36 lg:pb-20">
            <div className="zb-rise-quick flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.18em] text-[#8F8F98] uppercase">
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                </span>
                Free learning vault · 2026 edition
              </span>
              <span className="hidden text-[#8F8F98] md:inline">
                No signup. No paywall. Official links only.
              </span>
              <span className="hidden items-center gap-1.5 text-[#A1A1AA] sm:flex">
                {SKILL_TRACKS.length} skills
                <BookOpen className="h-3 w-3 text-[#FACC15]" />
              </span>
            </div>

            <h1 className="zb-display mt-10 text-[clamp(3rem,10.4vw,9rem)] text-white sm:mt-12">
              <span className="sr-only">Learn any skill. Pay nothing.</span>
              <span aria-hidden="true" className="block">
                <span className="zb-line">
                  <span style={{ animationDelay: "0.05s" }}>Learn any skill.</span>
                </span>
                <span className="zb-line">
                  <span
                    style={{ animationDelay: "0.17s" }}
                    className="zb-serif text-[#FACC15]"
                  >
                    Pay nothing.
                  </span>
                </span>
              </span>
            </h1>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="zb-rise-quick zb-d2 lg:col-span-7">
                <p className="max-w-xl text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                  Free courses for every skill, complete roadmaps, free AI tools,
                  free APIs of every kind, free GPU compute and the open-source
                  swap for every paid app.{" "}
                  {RESOURCE_COUNT} hand-picked links, each going straight to the
                  official source so nothing can expire behind a login.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {JUMP_LINKS.map((link) => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => jumpTo(link.id)}
                      className="group inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.03] px-4 text-[13px] font-medium text-[#E4E4E7] transition-all duration-300 hover:border-[#FACC15]/60 hover:bg-[#FACC15]/[0.07] hover:text-[#FACC15]"
                    >
                      {link.label}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="zb-rise-quick zb-d3 lg:col-span-5">
                <dl className="grid grid-cols-4 gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f]/80 p-5 backdrop-blur">
                  {[
                    { value: FREE_COURSE_COUNT, label: "Free courses" },
                    { value: RESOURCE_COUNT, label: "Free resources" },
                    { value: SKILL_TRACKS.length, label: "Skill tracks" },
                    { value: "₹0", label: "Forever" },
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

        {/* ---------- Skill tracks ---------- */}
        <section
          id="tracks"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <GraduationCap className="h-4 w-4" />
                  01 / Skill tracks
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Pick a skill. Start today.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Each track has a roadmap plus hand-checked free courses from
                  freeCodeCamp, Harvard, MIT, Kaggle, MDN — now with the best
                  free YouTube playlists from Net Ninja, Chai aur Code,
                  CodeWithHarry and more.
                </p>
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#8F8F98]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skills or courses..."
                  aria-label="Search skills or courses"
                  className="h-11 w-full rounded-full border border-white/[0.1] bg-white/[0.03] pr-10 pl-9 text-sm text-white placeholder-[#8F8F98] transition-colors focus:border-[#FACC15]/60 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#8F8F98] transition-colors hover:bg-white/[0.06] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {filteredTracks.length === 0 ? (
              <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#0c0c0f] py-16 text-center text-sm text-[#8F8F98]">
                No course matches &ldquo;{query}&rdquo;.{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[#FACC15] underline underline-offset-4"
                >
                  Reset search
                </button>
              </div>
            ) : (
              <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredTracks.map((track) => {
                  const index = SKILL_TRACKS.findIndex(
                    (t) => t.slug === track.slug
                  );
                  const expanded = Boolean(expandedTracks[track.slug]) || Boolean(query.trim());
                  const visibleCourses = expanded
                    ? track.courses
                    : track.courses.slice(0, TRACK_COURSE_PREVIEW);
                  const hiddenCourses = track.courses.length - visibleCourses.length;
                  const certCount = track.courses.filter((course) => course.cert).length;
                  return (
                    <article
                      key={track.slug}
                      id={track.slug}
                      className="group relative flex scroll-mt-28 flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="font-mono text-[10px] text-[#8F8F98]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                            {track.name}
                          </h3>
                          <p className="mt-1 text-[13px] leading-relaxed text-[#8F8F98]">
                            {track.tagline}
                          </p>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <span className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA] tabular-nums">
                            {track.courses.length} courses
                          </span>
                          {certCount > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/15 px-2.5 py-1 font-mono text-[10px] text-[#86EFAC] tabular-nums">
                              <Award className="h-3 w-3" />
                              {certCount} free cert{certCount > 1 ? "s" : ""}
                            </span>
                          )}
                        </div>
                      </div>

                      <a
                        href={track.roadmapUrl}
                        {...(track.roadmapUrl.startsWith("/")
                          ? {}
                          : { target: "_blank", rel: "noopener noreferrer" })}
                        className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#FACC15] transition-colors duration-300 hover:bg-[#FACC15] hover:text-[#08080a]"
                      >
                        <Map className="h-3.5 w-3.5" />
                        {track.roadmapLabel}
                        <ArrowUpRight className="h-3 w-3" />
                      </a>

                      <ul className="mt-4 flex-1 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                        {visibleCourses.map((course) => (
                          <li key={course.url}>
                            <a
                              href={course.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/course flex items-center justify-between gap-3 py-2.5"
                            >
                              <span className="min-w-0">
                                <span className="block truncate text-[13.5px] font-medium text-[#E4E4E7] transition-colors duration-200 group-hover/course:text-[#FACC15]">
                                  {course.title}
                                </span>
                                <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[10px] tracking-[0.1em] text-[#8F8F98] uppercase">
                                  {/youtube\.com|youtu\.be/.test(course.url) && (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FF0000]/40 bg-[#FF0000]/15 px-1.5 py-px text-[9px] font-semibold tracking-[0.06em] text-[#FF8A8A]">
                                      <Play className="h-2 w-2 fill-current" />
                                      YouTube
                                    </span>
                                  )}
                                  {course.cert && (
                                    <span className="inline-flex items-center gap-1 rounded-full border border-[#4ADE80]/40 bg-[#4ADE80]/15 px-1.5 py-px text-[9px] font-semibold tracking-[0.06em] text-[#86EFAC]">
                                      <Award className="h-2 w-2" />
                                      {course.cert}
                                    </span>
                                  )}
                                  <span>
                                    {course.by} · {course.level}
                                  </span>
                                </span>
                              </span>
                              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover/course:translate-x-0.5 group-hover/course:-translate-y-0.5 group-hover/course:text-[#FACC15]" />
                            </a>
                          </li>
                        ))}
                      </ul>
                      {hiddenCourses > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedTracks((prev) => ({ ...prev, [track.slug]: true }))
                          }
                          className="mt-3 inline-flex items-center justify-center rounded-full border border-white/[0.1] px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-[#A1A1AA] uppercase transition-colors hover:border-[#FACC15]/40 hover:text-[#FACC15]"
                        >
                          + {hiddenCourses} more courses
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* ---------- Roadmaps ---------- */}
        <section
          id="roadmaps"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Map className="h-4 w-4" />
                02 / Roadmaps
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Know the whole path before you start.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Step-by-step developer roadmaps from roadmap.sh plus OssVault
                guides. Open one, pick a box, and find a free course for it
                above.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {ROADMAPS.map((roadmap, i) => (
                <a
                  key={roadmap.label}
                  href={roadmap.url}
                  {...(roadmap.url.startsWith("/")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0c0c0f] px-4 py-4 transition-all duration-300 hover:border-[#FACC15]/50 hover:bg-[#FACC15]/[0.05]"
                >
                  <span className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10px] text-[#8F8F98]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[14px] font-semibold text-white transition-colors group-hover:text-[#FACC15]">
                      {roadmap.label}
                    </span>
                    {roadmap.url.startsWith("/") && (
                      <span className="rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.08] px-1.5 py-0.5 font-mono text-[8.5px] tracking-[0.08em] text-[#FACC15] uppercase">
                        Guide
                      </span>
                    )}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Free AI tools ---------- */}
        <section
          id="ai"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Sparkles className="h-4 w-4" />
                  03 / Free AI tools
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Free AI tools. Zero API bills.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Local LLMs, coding agents, voice, image and RAG stacks that
                  run on your own machine. Your laptop is set to{" "}
                  <span className="text-white">
                    {hardwareProfile === "8gb"
                      ? "8GB RAM"
                      : hardwareProfile === "16gb"
                        ? "16GB Mac"
                        : "Dedicated GPU"}
                  </span>
                  .
                </p>
              </div>
              <a
                href="/ai-tools"
                className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors hover:bg-white lg:self-end"
              >
                Browse all free AI tools
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {FREE_AI_TOOLS.map((tool) => {
                const fits = matchesHardware(tool, hardwareProfile);
                return (
                  <div
                    key={tool.slug}
                    className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-4 transition-colors duration-300 hover:border-white/[0.16]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTool(tool)}
                        className="text-left text-[15px] font-semibold tracking-tight text-white transition-colors hover:text-[#FACC15]"
                      >
                        {tool.name}
                      </button>
                      <span
                        className={cn(
                          "shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] uppercase",
                          tool.licenseTier === "true-oss"
                            ? "border-[#FACC15]/30 bg-[#FACC15]/[0.08] text-[#FACC15]"
                            : "border-white/[0.1] bg-white/[0.03] text-[#A1A1AA]"
                        )}
                      >
                        {tool.licenseType}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-relaxed text-[#8F8F98]">
                      {tool.tagline}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] uppercase",
                          fits ? "text-[#4ADE80]" : "text-[#8F8F98]"
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full",
                            fits ? "bg-[#4ADE80]" : "bg-[#6B6B74]"
                          )}
                        />
                        {fits ? tool.hardwareLabel : `Needs ${tool.minRamGb}GB+`}
                      </span>
                      <span className="flex items-center gap-3 text-xs">
                        <button
                          type="button"
                          onClick={() => setActiveTool(tool)}
                          className="font-medium text-[#A1A1AA] transition-colors hover:text-white"
                        >
                          Details
                        </button>
                        <a
                          href={tool.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#FACC15] transition-colors hover:text-white"
                        >
                          Site
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- Free APIs ---------- */}
        <section
          id="free-apis"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Zap className="h-4 w-4" />
                  04 / Free APIs
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Free APIs for every side project.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  {FREE_API_SHELF.blurb}{" "}
                  <a
                    href={FREE_FOR_DEV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#FACC15] underline decoration-[#FACC15]/40 underline-offset-4 transition-colors hover:text-white"
                  >
                    Browse free-for.dev
                  </a>
                  .
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.07] px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase lg:self-end">
                <Zap className="h-3.5 w-3.5" />
                {FREE_API_SHELF.items.length} free APIs
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {FREE_API_SHELF.items.map((item) => (
                <ResourceCard key={item.name} item={item} />
              ))}
            </div>

            <p className="mt-5 font-mono text-[10px] tracking-[0.12em] text-[#8F8F98] uppercase">
              Free tiers change often. Confirm the current limits on the
              official page. Curated with reference from free-for.dev.
            </p>
          </div>
        </section>

        {/* ---------- Free GPU & AI compute ---------- */}
        <section
          id="free-gpu"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Cpu className="h-4 w-4" />
                  05 / Free GPU &amp; AI compute
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  No GPU? Borrow someone else&apos;s.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  {FREE_GPU_SHELF.blurb}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.07] px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase lg:self-end">
                <Zap className="h-3.5 w-3.5" />
                {FREE_GPU_SHELF.items.length} free GPU sources
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {FREE_GPU_SHELF.items.map((item) => (
                <ResourceCard key={item.name} item={item} />
              ))}
            </div>

            <p className="mt-5 font-mono text-[10px] tracking-[0.12em] text-[#8F8F98] uppercase">
              Free tiers and quotas change often. Confirm the current limits on
              the official page before you rely on one.
            </p>
          </div>
        </section>

        {/* ---------- More free shelves ---------- */}
        <section
          id="shelves"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Layers className="h-4 w-4" />
                06 / More free shelves
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Everything else that should be free.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Agent skills, free AI APIs, hosting, student perks, interview prep,
                design assets, datasets and books. {RESOURCE_COUNT - FREE_COURSE_COUNT}{" "}
                hand-picked links across {OTHER_SHELVES.length} shelves.
              </p>
            </div>

            <div
              role="group"
              aria-label="Free resource shelves"
              className="zb-no-scrollbar -mx-1 mt-8 flex gap-2 overflow-x-auto px-1 pb-2"
            >
              {OTHER_SHELVES.map((shelf) => {
                const active = currentShelf.slug === shelf.slug;
                return (
                  <button
                    key={shelf.slug}
                    type="button"
                    onClick={() => setActiveShelf(shelf.slug)}
                    aria-pressed={active}
                    className={cn(
                      "flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300",
                      active
                        ? "border-white bg-white text-[#08080a]"
                        : "border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] hover:border-white/25 hover:text-white"
                    )}
                  >
                    {shelf.title}
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-px font-mono text-[10px] tabular-nums",
                        active
                          ? "bg-black/10 text-black/70"
                          : "bg-white/[0.06] text-[#8F8F98]"
                      )}
                    >
                      {shelf.items.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 max-w-2xl">
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {currentShelf.title}
              </h3>
              <p className="mt-1 text-[14px] leading-relaxed text-[#8F8F98]">
                {currentShelf.blurb}
              </p>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {currentShelf.items.map((item) => (
                <ResourceCard key={item.name} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Open-source swaps ---------- */}
        <section
          id="swaps"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <ArrowRight className="h-4 w-4" />
                07 / Open-source swaps
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Every paid tool has a free swap.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                All {ALL_PAID_SAAS.length} paid tools in the OssVault stack,
                mapped to an open-source replacement you can self-host. Click
                Details for install steps and RAM needs.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {visibleSwaps.map((paid) => {
                const swap = getDefaultSwapForPaid(paid);
                if (!swap) return null;
                return (
                  <article
                    key={paid.slug}
                    id={`swap-${paid.slug}`}
                    className="flex scroll-mt-28 flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-4 transition-colors duration-300 hover:border-[#FACC15]/35"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate text-[12.5px] text-[#8F8F98] line-through decoration-[#F87171]/60 decoration-[1.5px]">
                        {paid.name} · {formatInr(paid.monthlyCostInr)}/mo
                      </span>
                      <span className="shrink-0 rounded-full border border-white/[0.08] px-2 py-0.5 font-mono text-[9px] tracking-[0.08em] text-[#8F8F98] uppercase">
                        {paid.category}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2">
                      <span className="text-[#FACC15]">→</span>
                      <span className="truncate text-[16px] font-semibold tracking-tight text-white">
                        {swap.name}
                      </span>
                      <span className="ml-auto shrink-0 rounded-md bg-[#FACC15] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#08080a]">
                        ₹0
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-[12.5px] leading-relaxed text-[#8F8F98]">
                      {swap.tagline}
                    </p>
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() => setActiveTool(swap)}
                        className="font-medium text-white transition-colors hover:text-[#FACC15]"
                      >
                        Details
                      </button>
                      <span className="flex items-center gap-3">
                        <a
                          href={swap.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-white"
                        >
                          Website
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        <a
                          href={swap.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-white"
                        >
                          GitHub
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
            {ALL_PAID_SAAS.length > 18 && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllSwaps((v) => !v)}
                  className="inline-flex h-10 items-center rounded-full border border-white/[0.12] px-5 text-xs font-semibold text-white transition-colors hover:border-[#FACC15]/50 hover:text-[#FACC15]"
                >
                  {showAllSwaps
                    ? "Show fewer swaps"
                    : `Show all ${ALL_PAID_SAAS.length} swaps`}
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      {activeTool && (
        <ToolDrawer
          tool={activeTool}
          hardwareProfile={hardwareProfile}
          inStack={false}
          onClose={() => setActiveTool(null)}
          onToggleStack={() => {}}
        />
      )}

      {cmdOpen && (
        <CommandPalette
          open={cmdOpen}
          tools={ALL_OSS_TOOLS}
          hardwareProfile={hardwareProfile}
          onClose={() => setCmdOpen(false)}
          onSelectTool={(tool) => setActiveTool(tool)}
        />
      )}
    </div>
  );
}
