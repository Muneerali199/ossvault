"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Check,
  Clock,
  Code2,
  Compass,
  Globe,
  Layers,
  Map,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import type { HardwareProfile } from "@/types/tool";
import { NAV_COUNTS } from "@/data/nav-data";
import {
  OOPS_ARTIFACTS,
  OOPS_CONCEPTS,
  OOPS_FAQ,
  OOPS_PATTERN_GROUPS,
  OOPS_PHASES,
  OOPS_PILLARS,
  OOPS_RESOURCES,
  OOPS_RULES,
  OOPS_SOLID,
} from "@/data/oops-roadmap";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const JUMP_LINKS = [
  { id: "roadmap", label: "Roadmap" },
  { id: "pillars", label: "Playlists" },
  { id: "concepts", label: "Full OOP guide" },
  { id: "interview", label: "Interview Q&A" },
  { id: "how", label: "How to use" },
];

const RESOURCE_COUNT = OOPS_RESOURCES.length;
const PHASE_COUNT = OOPS_PHASES.length;
const TOTAL_VIDEOS = OOPS_RESOURCES.reduce(
  (sum, resource) => sum + resource.videos,
  0
);

function resourceLabel(n: number) {
  const resource = OOPS_RESOURCES.find((r) => r.number === n);
  return resource
    ? `Step ${String(n).padStart(2, "0")} · ${resource.name}`
    : "";
}

export function OopsPage() {
  const [hardwareProfile, setHardwareProfile] =
    useState<HardwareProfile>("8gb");

  return (
    <div id="top" className="min-h-screen bg-[#08080a] text-white">
      <a
        href="#roadmap"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08080a]"
      >
        Skip to OOP roadmap
      </a>

      <Navbar
        hardwareProfile={hardwareProfile}
        onHardwareChange={setHardwareProfile}
      />

      <main>
        <section className="relative isolate overflow-hidden bg-[#08080a]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
          >
            <div className="zb-grid-bg zb-grid-fade absolute inset-0 opacity-70" />
            <div className="absolute -top-48 right-[-10%] h-[620px] w-[620px] rounded-full bg-[#FACC15]/[0.1] blur-[150px]" />
            <div className="absolute bottom-[-20%] left-[-15%] h-[520px] w-[520px] rounded-full bg-[#FACC15]/[0.05] blur-[150px]" />
            <div className="zb-noise-overlay" />
            <div className="zb-display absolute -right-[2vw] bottom-0 hidden text-[26vw] leading-none text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.05)] sm:block">
              OOP
            </div>
          </div>

          <div className="relative mx-auto max-w-[1180px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36 lg:pb-20">
            <div className="zb-rise-quick flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.18em] text-[#8F8F98] uppercase">
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                </span>
                Free learning vault · OOP edition
              </span>
              <span className="hidden text-[#8F8F98] md:inline">
                No signup. No paywall. Official playlists + full guide.
              </span>
              <span className="hidden items-center gap-1.5 text-[#A1A1AA] sm:flex">
                {RESOURCE_COUNT} playlists
                <Boxes className="h-3 w-3 text-[#FACC15]" />
              </span>
            </div>

            <h1 className="zb-display mt-10 text-[clamp(2.45rem,9.8vw,8.5rem)] text-white sm:mt-12">
              <span className="sr-only">
                Object-Oriented Programming. Zero to LLD. Step by step.
              </span>
              <span aria-hidden="true" className="block">
                <span className="zb-line">
                  <span style={{ animationDelay: "0.05s" }}>OOP.</span>
                </span>
                <span className="zb-line">
                  <span
                    style={{ animationDelay: "0.17s" }}
                    className="zb-serif text-[#FACC15]"
                  >
                    Zero to LLD.
                  </span>
                </span>
              </span>
            </h1>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="zb-rise-quick zb-d2 lg:col-span-7">
                <p className="max-w-xl text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                  {RESOURCE_COUNT} hand-picked YouTube playlists aur ek complete
                  20-week guide — ek hi order me. Kunal Kushwaha se Java OOP
                  foundations, Safdar Dogar se C++ full course, IIT Roorkee se
                  academic fundamentals, Itsruntym se placement-focused OOP
                  &amp; SOLID, The Curious Coder se design patterns, ThinkX
                  Academy se object-oriented design, aur codeWithAryan se LLD +
                  multithreading capstone. Sab free, bill ₹0.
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
                    href="/learn"
                    className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FACC15] px-4 text-[13px] font-bold text-[#08080a] transition-colors duration-300 hover:bg-white"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    All skill tracks
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
                <p className="mt-4 font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
                  OOP guide · {NAV_COUNTS.freeCourses} free courses across{" "}
                  {NAV_COUNTS.tracks} tracks on{" "}
                  <a
                    href="/learn"
                    className="text-[#FACC15] underline-offset-4 hover:underline"
                  >
                    /learn
                  </a>
                </p>
              </div>

              <div className="zb-rise-quick zb-d3 lg:col-span-5">
                <dl className="grid grid-cols-4 gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f]/80 p-5 backdrop-blur">
                  {[
                    { value: RESOURCE_COUNT, label: "Playlists" },
                    { value: PHASE_COUNT, label: "Phases" },
                    { value: "20+", label: "Weeks" },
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
                <p className="mt-3 text-right font-mono text-[10px] tracking-[0.12em] text-[#8F8F98] uppercase">
                  {TOTAL_VIDEOS} videos across {RESOURCE_COUNT} playlists
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="roadmap"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Map className="h-4 w-4" />
                01 / Roadmap
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {PHASE_COUNT} phases. Ek clear order.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Phases ko order me follow karo. Har phase me ek playlist, tasks
                aur ek deliverable hai — use banaye bina next phase pe mat jao.
                OOP sirf videos dekhne se nahi aati; code likhne, UML banane aur
                trade-offs explain karne se aati hai.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:grid-cols-3 sm:p-6">
              {[
                {
                  icon: Play,
                  title: "1. Playlist dekho",
                  body: "Har phase ka playlist order me dekho aur concepts apne words me likho.",
                },
                {
                  icon: Terminal,
                  title: "2. Code + design banao",
                  body: "Phase ke tasks complete karo — code likho, UML banao aur deliverable save karo.",
                },
                {
                  icon: Sparkles,
                  title: "3. Explain & interview",
                  body: "Design ka trade-off loud explain karo aur mock LLD interviews do.",
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FACC15]/[0.12] text-[#FACC15]">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <ol className="mt-8 space-y-4">
              {OOPS_PHASES.map((phase) => (
                <li
                  key={phase.step}
                  className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <div className="flex items-center gap-3">
                        <span className="zb-display text-[44px] leading-none text-white/90 sm:text-[56px]">
                          {phase.step}
                        </span>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#FACC15] uppercase">
                        <Clock className="h-3 w-3" />
                        {phase.weeks}
                      </span>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {phase.resources.map((n) => (
                          <a
                            key={n}
                            href={`#pillar-${n}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/25 bg-[#FACC15]/[0.07] px-2.5 py-1 text-[11px] font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                          >
                            <Play className="h-2.5 w-2.5 fill-current" />
                            {resourceLabel(n)}
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {phase.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                        {phase.summary}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {phase.tasks.map((task) => (
                          <li
                            key={task}
                            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#D4D4D8]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#4ADE80]" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-3">
                      <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                        <div>
                          <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
                            <Terminal className="h-3 w-3 text-[#FACC15]" />
                            Deliverable
                          </p>
                          <p className="mt-2 text-[13px] leading-relaxed text-[#E4E4E7]">
                            {phase.deliverable}
                          </p>
                        </div>
                        <a
                          href={`#pillar-${phase.resources[0]}`}
                          className="inline-flex items-center gap-1 self-start text-xs font-semibold text-[#FACC15] transition-colors hover:text-white"
                        >
                          Start with the playlist
                          <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="pillars"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Layers className="h-4 w-4" />
                  02 / The {RESOURCE_COUNT} playlists
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {RESOURCE_COUNT} playlists. Ek complete OOP guide.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Har playlist ka apna kaam hai — Java foundations, C++ depth,
                  academic rigor, placement-focused SOLID, design patterns,
                  object-oriented design aur LLD + multithreading capstone.
                  Playlist kholo, follow karo, aur roadmap ke phase pe wapas
                  aakar deliverable complete karo.
                </p>
              </div>
              <a
                href="/learn"
                className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-white/[0.12] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15] lg:self-end"
              >
                Explore all free tracks
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {OOPS_RESOURCES.map((resource) => (
                <article
                  key={resource.number}
                  id={`pillar-${resource.number}`}
                  className="group flex scroll-mt-28 flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                        Step {String(resource.number).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {resource.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10.5px] tracking-[0.1em] text-[#8F8F98] uppercase">
                        {resource.subtitle}
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <span className="rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[9.5px] tracking-[0.08em] text-[#A1A1AA] uppercase">
                        {resource.level}
                      </span>
                      <span className="rounded-full border border-[#FACC15]/20 bg-[#FACC15]/[0.06] px-2.5 py-1 font-mono text-[9.5px] tracking-[0.08em] text-[#FACC15] uppercase">
                        {resource.videos} videos
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 border-l-2 border-[#FACC15]/50 pl-3 text-[13.5px] leading-relaxed text-[#E4E4E7]">
                    {resource.angle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {resource.focus.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#A1A1AA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-end">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${resource.playlistTitle} on YouTube`}
                      className="group/yt block overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0d] transition-all duration-300 hover:border-[#FF0000]/60 hover:shadow-[0_18px_50px_-20px_rgba(255,0,0,0.55)]"
                    >
                      <div className="relative flex items-center gap-3.5 overflow-hidden px-4 pt-4 pb-3.5">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-16 -right-10 h-36 w-36 rounded-full bg-[#FF0000]/25 opacity-70 blur-3xl transition-opacity duration-300 group-hover/yt:opacity-100"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#FF0000]/[0.14] to-transparent"
                        />
                        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF0000] shadow-[0_10px_28px_-8px_rgba(255,0,0,0.85)] transition-transform duration-300 group-hover/yt:scale-110">
                          <Play className="h-5 w-5 translate-x-px fill-white text-white" />
                        </span>
                        <span className="relative min-w-0">
                          <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-[#FF8A8A] uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#FF0000]" />
                            YouTube playlist · {resource.videos} videos
                          </span>
                          <span className="mt-1 line-clamp-2 block text-[13.5px] font-semibold leading-snug text-white transition-colors duration-200 group-hover/yt:text-[#FFB3B3]">
                            {resource.playlistTitle}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                        <span className="flex min-w-0 items-center gap-2 text-[12px] text-[#A1A1AA]">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF0000] to-[#8B0000] text-[9px] font-bold text-white uppercase">
                            {resource.channel.charAt(0)}
                          </span>
                          <span className="truncate">{resource.channel}</span>
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#FF0000] px-3 py-1.5 text-[11px] font-bold text-white transition-colors duration-300 group-hover/yt:bg-white group-hover/yt:text-[#FF0000]">
                          Watch
                          <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover/yt:translate-x-0.5 group-hover/yt:-translate-y-0.5" />
                        </span>
                      </div>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="concepts"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Code2 className="h-4 w-4" />
                03 / Full OOP guide
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                4 pillars, 14 concepts, SOLID aur patterns.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Ye page sirf playlist collection nahi hai — neeche complete OOP
                revision guide hai. Har concept ke saath ek interview question
                bhi diya hai, taaki padhte waqt hi tum apna answer soch sako.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#FACC15]" />
              <h3 className="text-xl font-semibold tracking-tight text-white">
                The 4 pillars of OOP
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {OOPS_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                        Pillar {String(pillar.number).padStart(2, "0")}
                      </span>
                      <h4 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {pillar.name}
                      </h4>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FACC15]/[0.12] text-[#FACC15]">
                      <Code2 className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[10.5px] tracking-[0.1em] text-[#8F8F98] uppercase">
                    {pillar.hindi}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#E4E4E7]">
                    {pillar.definition}
                  </p>
                  <p className="mt-4 border-l-2 border-[#FACC15]/50 pl-3 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                    <span className="font-semibold text-white">Real world: </span>
                    {pillar.realWorld}
                  </p>
                  <p className="mt-4 flex items-start gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3 text-[12.5px] leading-relaxed text-[#A1A1AA]">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
                    <span>{pillar.tip}</span>
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#FACC15]" />
              <h3 className="text-xl font-semibold tracking-tight text-white">
                14 core concepts you must be able to explain
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {OOPS_CONCEPTS.map((concept) => (
                <article
                  key={concept.number}
                  className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
                      {concept.category}
                    </span>
                    <span className="font-mono text-[10px] text-[#8F8F98]">
                      {String(concept.number).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="mt-2 text-[16px] font-semibold leading-snug text-white">
                    {concept.title}
                  </h4>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {concept.summary}
                  </p>
                  <p className="mt-4 border-t border-white/[0.07] pt-3 text-[12.5px] leading-relaxed text-[#D4D4D8]">
                    <span className="font-mono text-[9.5px] tracking-[0.12em] text-[#FACC15] uppercase">
                      Interview Q ·{" "}
                    </span>
                    {concept.interviewQuestion}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-14">
              <div className="max-w-2xl">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  SOLID principles — before vs after
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                  SOLID interviews me definition se zyada example matter karta
                  hai. Har principle ka ek bad design aur ek clean design yaad
                  rakho.
                </p>
              </div>
              <div className="mt-4 space-y-3">
                {OOPS_SOLID.map((item) => (
                  <article
                    key={item.letter}
                    className="grid grid-cols-1 gap-4 rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6 lg:grid-cols-12"
                  >
                    <div className="flex items-center gap-3 lg:col-span-3">
                      <span className="zb-display text-[48px] leading-none text-[#FACC15]">
                        {item.letter}
                      </span>
                      <div>
                        <h4 className="text-[17px] font-semibold leading-snug text-white">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#A1A1AA]">
                          {item.rule}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-[#FF6B6B]/20 bg-[#FF6B6B]/[0.05] p-3.5 lg:col-span-4">
                      <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#FF9B9B] uppercase">
                        Bad
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#E4E4E7]">
                        {item.bad}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#4ADE80]/20 bg-[#4ADE80]/[0.05] p-3.5 lg:col-span-5">
                      <p className="font-mono text-[9.5px] tracking-[0.14em] text-[#86EFAC] uppercase">
                        Good
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#E4E4E7]">
                        {item.good}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-14">
              <div className="max-w-2xl">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  Design patterns — 3 families
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#A1A1AA]">
                  Pattern ka naam yaad karne se pehle problem samjho. Ye 3
                  families har LLD interview aur real codebase me repeat hoti
                  hain.
                </p>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {OOPS_PATTERN_GROUPS.map((group) => (
                  <article
                    key={group.group}
                    className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6"
                  >
                    <h4 className="text-xl font-semibold tracking-tight text-white">
                      {group.group}
                    </h4>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#A1A1AA]">
                      {group.use}
                    </p>
                    <ul className="mt-4 space-y-2.5">
                      {group.patterns.map((pattern) => (
                        <li
                          key={pattern.name}
                          className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3"
                        >
                          <p className="text-[13.5px] font-semibold text-white">
                            {pattern.name}
                          </p>
                          <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#A1A1AA]">
                            {pattern.oneLiner}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="interview"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Sparkles className="h-4 w-4" />
                  04 / Interview Q&amp;A
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {OOPS_FAQ.length} questions. Har OOP interview me kaam aayenge.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Pehle khud answer socho, phir kholo. Definition + example +
                  trade-off — teeno bolne ki aadat banao. Yehi 3 cheezein
                  interviewer ko convince karti hain.
                </p>
                <div className="mt-6 rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-4 text-[13px] leading-relaxed text-[#D4D4D8]">
                  <span className="font-semibold text-[#FACC15]">Pro tip:</span>{" "}
                  Har answer me ek chhota code example ya class diagram zaroor
                  mention karo. Ratta nahi, reasoning dikhani hai.
                </div>
              </div>

              <div className="space-y-3 lg:col-span-8">
                {OOPS_FAQ.map((item) => (
                  <details
                    key={item.question}
                    className="group rounded-2xl border border-white/[0.08] bg-[#0c0c0f] transition-colors open:border-[#FACC15]/40"
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 text-left text-[15px] font-semibold text-white marker:hidden">
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.12] font-mono text-sm text-[#FACC15] transition-transform duration-200 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="px-5 pb-5 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="how"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Sparkles className="h-4 w-4" />
                05 / How to use
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Char rules. Aur 6 proof artifacts.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Video dekhna aadhi journey hai. Yeh rules ensure karte hain ki 20
                weeks baad tumhare paas sirf notes na ho — code, UML, patterns
                aur ek LLD capstone ho.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OOPS_RULES.map((rule) => (
                <article
                  key={rule.step}
                  className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15]">
                    {rule.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-white">
                    {rule.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                    {rule.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#FACC15]" />
              <h3 className="text-xl font-semibold tracking-tight text-white">
                Proof artifacts you&apos;ll build
              </h3>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {OOPS_ARTIFACTS.map((artifact) => (
                <article
                  key={artifact.step}
                  className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FACC15]/[0.12] font-mono text-[10px] font-bold text-[#FACC15]">
                      {artifact.step}
                    </span>
                    <h4 className="text-[15px] font-semibold text-white">
                      {artifact.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {artifact.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#FACC15] uppercase">
                  Ready?
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Step 1 kholo aur aaj hi shuru karo.
                </h3>
                <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#A1A1AA]">
                  <Globe className="mr-1 inline h-4 w-4 text-[#FACC15]" />
                  Har playlist free hai. Saath me frontend, backend, networking,
                  system design, product management, AI aur baaki free tracks
                  bhi{" "}
                  <a
                    href="/learn"
                    className="text-[#FACC15] underline-offset-4 hover:underline"
                  >
                    /learn
                  </a>{" "}
                  pe available hain.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <a
                  href="#pillar-1"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors hover:bg-white"
                >
                  <Zap className="h-4 w-4" />
                  Start Step 01
                </a>
                <a
                  href="/learn"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                >
                  All free tracks
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
