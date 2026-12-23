"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Clock,
  GitBranch,
  GitCommitHorizontal,
  GitPullRequest,
  GraduationCap,
  Layers,
  Map,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import type { HardwareProfile } from "@/types/tool";
import { FREE_COURSE_COUNT, SKILL_TRACKS } from "@/data/resources";
import {
  GIT_CERTIFICATIONS,
  GIT_COMMANDS,
  GIT_PHASES,
  GIT_PILLARS,
  GIT_REFERENCES,
  GIT_RULES,
} from "@/data/git-roadmap";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const JUMP_LINKS = [
  { id: "roadmap", label: "Guide" },
  { id: "playlists", label: "7 Playlists" },
  { id: "certifications", label: "Free certifications" },
  { id: "references", label: "References" },
  { id: "how", label: "Rules" },
];

const PLAYLIST_COUNT = GIT_PILLARS.length;
const PHASE_COUNT = GIT_PHASES.length;
const FREE_CERT_COUNT = GIT_CERTIFICATIONS.filter(
  (cert) => cert.certificate === "Free certificate"
).length;
const GIT_TRACK = SKILL_TRACKS.find((track) => track.slug === "git");
const GIT_TRACK_INDEX = SKILL_TRACKS.findIndex((track) => track.slug === "git") + 1;
const TOTAL_RESOURCES = GIT_TRACK?.courses.length ?? 0;

function pillarLabel(n: number) {
  const pillar = GIT_PILLARS.find((p) => p.number === n);
  return pillar
    ? `Playlist ${String(n).padStart(2, "0")} · ${pillar.name}`
    : "";
}

export function GitHubPage() {
  const [hardwareProfile, setHardwareProfile] =
    useState<HardwareProfile>("8gb");

  return (
    <div id="top" className="min-h-screen bg-[#08080a] text-white">
      <a
        href="#roadmap"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08080a]"
      >
        Skip to Git and GitHub guide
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
              GIT
            </div>
          </div>

          <div className="relative mx-auto max-w-[1180px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36 lg:pb-20">
            <div className="zb-rise-quick flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.18em] text-[#8F8F98] uppercase">
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                </span>
                Free learning vault · Git &amp; GitHub edition
              </span>
              <span className="hidden text-[#8F8F98] md:inline">
                No signup. No paywall. 7 playlists, zero overlap.
              </span>
              <span className="hidden items-center gap-1.5 text-[#A1A1AA] sm:flex">
                {PLAYLIST_COUNT} playlists
                <GitBranch className="h-3 w-3 text-[#FACC15]" />
              </span>
            </div>

            <h1 className="zb-display mt-10 text-[clamp(2.9rem,9.2vw,8rem)] text-white sm:mt-12">
              <span className="sr-only">
                Git &amp; GitHub. Zero to merged PR.
              </span>
              <span aria-hidden="true" className="block">
                <span className="zb-line">
                  <span style={{ animationDelay: "0.05s" }}>
                    Git &amp; GitHub.
                  </span>
                </span>
                <span className="zb-line">
                  <span
                    style={{ animationDelay: "0.17s" }}
                    className="zb-serif text-[#FACC15]"
                  >
                    Zero to merged PR.
                  </span>
                </span>
              </span>
            </h1>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="zb-rise-quick zb-d2 lg:col-span-7">
                <p className="max-w-xl text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                  {PLAYLIST_COUNT} hand-picked YouTube playlists with zero
                  overlap and one clear guide. Git internals se shuru karo,
                  rebase, cherry-pick, stash aur reflog master karo, GitHub
                  Actions se CI/CD lagao, apna pehla clean open-source PR raise
                  karo, aur hackathons se GSoC 2026 tak ka roadmap follow karo.
                  Sab free, bill ₹0.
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
                  Git &amp; Open Source is track #{GIT_TRACK_INDEX} on{" "}
                  <a
                    href="/learn#git"
                    className="text-[#FACC15] underline-offset-4 hover:underline"
                  >
                    /learn
                  </a>{" "}
                  · {TOTAL_RESOURCES} resources · {FREE_COURSE_COUNT} free
                  courses across {SKILL_TRACKS.length} tracks
                </p>
              </div>

              <div className="zb-rise-quick zb-d3 lg:col-span-5">
                <dl className="grid grid-cols-4 gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f]/80 p-5 backdrop-blur">
                  {[
                    { value: PLAYLIST_COUNT, label: "Playlists" },
                    { value: PHASE_COUNT, label: "Phases" },
                    { value: FREE_CERT_COUNT, label: "Free certs" },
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

        <section
          id="roadmap"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Map className="h-4 w-4" />
                  01 / Guide &amp; roadmap
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  {PHASE_COUNT} phases. Ek clear order.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Phases ko order me follow karo. Har phase ka ek deliverable
                  hai — pehle usse apne repo me complete karo, phir next phase
                  pe jao. Videos dekhte waqt saath me terminal kholo aur
                  commands khud type karo.
                </p>
              </div>
              <a
                href="https://roadmap.sh/git-github"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.07] px-5 text-sm font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a] lg:self-end"
              >
                <GitBranch className="h-4 w-4" />
                Git &amp; GitHub roadmap (roadmap.sh)
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <ol className="mt-10 space-y-4">
              {GIT_PHASES.map((phase) => (
                <li
                  key={phase.step}
                  id={`phase-${phase.step}`}
                  className="group relative scroll-mt-28 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40 sm:p-7"
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-3">
                      <div className="flex items-center gap-3">
                        <span className="zb-display text-[44px] leading-none text-white/90 sm:text-[56px]">
                          {phase.step}
                        </span>
                        {phase.optional && (
                          <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] tracking-[0.1em] text-[#A1A1AA] uppercase">
                            Optional
                          </span>
                        )}
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#FACC15] uppercase">
                        <Clock className="h-3 w-3" />
                        {phase.weeks}
                      </span>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {phase.pillars.map((n) => (
                          <a
                            key={n}
                            href={`#pillar-${n}`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/25 bg-[#FACC15]/[0.07] px-2.5 py-1 text-[11px] font-semibold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                          >
                            <Play className="h-2.5 w-2.5 fill-current" />
                            {pillarLabel(n)}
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
                            <GitPullRequest className="h-3 w-3 text-[#FACC15]" />
                            Deliverable
                          </p>
                          <p className="mt-2 text-[13px] leading-relaxed text-[#E4E4E7]">
                            {phase.deliverable}
                          </p>
                        </div>
                        <a
                          href={`#pillar-${phase.pillars[0]}`}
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

            <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Terminal className="h-3.5 w-3.5" />
                    Daily-driver cheat sheet
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Ye {GIT_COMMANDS.length} commands roz kaam aayenge.
                  </h3>
                </div>
                <span className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-[#8F8F98] uppercase">
                  Practice &gt; memorise
                </span>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-2">
                {GIT_COMMANDS.map((item) => (
                  <div
                    key={item.command}
                    className="flex flex-col gap-1.5 rounded-2xl border border-white/[0.07] bg-[#08080a] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <code className="shrink-0 font-mono text-[12px] text-[#FACC15]">
                      {item.command}
                    </code>
                    <span className="text-[12.5px] leading-relaxed text-[#A1A1AA] sm:text-right">
                      {item.purpose}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="playlists"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <Layers className="h-4 w-4" />
                  02 / Top 7 playlists
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Top 7 Git, GitHub &amp; Open Source Playlists
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                  Zero overlap. Har playlist ka apna clear job hai — Git
                  basics, deep internals, CI/CD, first PR, maintainer mindset,
                  hackathons/GSoC aur career roadmap. Playlist kholo, follow
                  karo, aur roadmap ke phase pe wapas aakar deliverable
                  complete karo.
                </p>
              </div>
              <a
                href="/learn#git"
                className="group inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full border border-white/[0.12] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15] lg:self-end"
              >
                Free Git resources on Learn
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {GIT_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  id={`pillar-${pillar.number}`}
                  className="group flex scroll-mt-28 flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                        Playlist {String(pillar.number).padStart(2, "0")} /{" "}
                        {String(PLAYLIST_COUNT).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {pillar.name}
                      </h3>
                      <p className="mt-1 font-mono text-[10.5px] tracking-[0.1em] text-[#8F8F98] uppercase">
                        {pillar.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/[0.08] px-2.5 py-1 font-mono text-[9.5px] tracking-[0.08em] text-[#A1A1AA] uppercase">
                      {pillar.level}
                    </span>
                  </div>

                  <p className="mt-4 border-l-2 border-[#FACC15]/50 pl-3 text-[13.5px] leading-relaxed text-[#E4E4E7]">
                    {pillar.angle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.focus.map((item) => (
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
                      href={pillar.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${pillar.playlistTitle} on YouTube`}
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
                            YouTube playlist
                          </span>
                          <span className="mt-1 line-clamp-2 block text-[13.5px] font-semibold leading-snug text-white transition-colors duration-200 group-hover/yt:text-[#FFB3B3]">
                            {pillar.playlistTitle}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                        <span className="flex min-w-0 items-center gap-2 text-[12px] text-[#A1A1AA]">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF0000] to-[#8B0000] text-[9px] font-bold text-white uppercase">
                            {pillar.channel.charAt(0)}
                          </span>
                          <span className="truncate">{pillar.channel}</span>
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
          id="certifications"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <GraduationCap className="h-4 w-4" />
                03 / Free certifications
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Free courses with certificates.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Resume aur LinkedIn pe free certificates achhe lagte hain,
                lekin unse zyada strong proof aapke merged PRs hain. Neeche
                sirf free courses/certificates hain — jahan exam optional ya
                paid ho sakta hai, wahan clearly likha hai.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {GIT_CERTIFICATIONS.map((cert) => {
                const freeCertificate =
                  cert.certificate === "Free certificate";
                return (
                  <article
                    key={cert.name}
                    className={`group flex flex-col rounded-3xl border bg-[#0c0c0f] p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6 ${
                      cert.highlight
                        ? "border-[#4ADE80]/25 hover:border-[#4ADE80]/50"
                        : "border-white/[0.08] hover:border-[#FACC15]/45"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
                        {cert.provider}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-[0.08em] uppercase ${
                          freeCertificate
                            ? "border-[#4ADE80]/40 bg-[#4ADE80]/15 text-[#86EFAC]"
                            : "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#FBBF24]"
                        }`}
                      >
                        <Award className="h-3 w-3" />
                        {cert.certificate}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#FACC15]">
                      {cert.name}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                      {cert.note}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#D4D4D8]">
                        {cert.cost}
                      </span>
                      <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#A1A1AA]">
                        {cert.level}
                      </span>
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#A1A1AA]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-1 flex-col justify-end">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between gap-2 rounded-full border border-[#FACC15]/30 bg-[#FACC15]/[0.07] px-4 py-2.5 text-[12.5px] font-bold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#08080a]"
                      >
                        Open free course
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-4 text-[13.5px] leading-relaxed text-[#E4E4E7] sm:items-center">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15] sm:mt-0" />
              <p>
                Certificate ke saath ek chhota proof banao: Phase 04 ka merged
                PR + profile README. Recruiters aur maintainers ke liye merged
                PR aapka sabse strong open-source certificate hai.
              </p>
            </div>
          </div>
        </section>

        <section
          id="references"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <BookOpen className="h-4 w-4" />
                04 / Free references
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Playlists ke saath ye bhi rakho.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Official book, interactive labs, games aur guides — jab koi
                command bhool jao ya Git ka koi edge case samajh na aaye, yahan
                wapas aao.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {GIT_REFERENCES.map((item) => (
                <a
                  key={item.url}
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
                        {item.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] text-[#8F8F98] uppercase">
                    <span className="rounded-full border border-white/[0.08] px-2 py-0.5">
                      {item.level}
                    </span>
                    <span className="rounded-full border border-[#FACC15]/25 bg-[#FACC15]/[0.07] px-2 py-0.5 text-[#FACC15]">
                      {item.tag}
                    </span>
                  </div>
                </a>
              ))}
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
                Char rules. Bas itna hi.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Git sirf padhne se nahi aata — commands type karne se aata hai.
                Ye rules ensure karte hain ki 10 weeks baad aapke paas sirf
                notes na ho, balki merged PRs aur clean GitHub profile ho.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {GIT_RULES.map((rule) => (
                <article
                  key={rule.step}
                  className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FACC15]/30 font-mono text-[10px] tracking-[0.16em] text-[#FACC15]">
                    {rule.step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-white">
                    {rule.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                    {rule.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#FACC15] uppercase">
                  <GitCommitHorizontal className="h-4 w-4" />
                  Ready?
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Phase 01 kholo aur aaj hi pehla commit karo.
                </h3>
                <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-[#A1A1AA]">
                  Ek repo initialize karo, ek branch banao aur ek clean commit
                  push karo. Baaki skills — frontend, backend, DSA, AI, DevOps
                  aur more — sab free tracks me available hain.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <a
                  href="#phase-01"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors hover:bg-white"
                >
                  <Zap className="h-4 w-4" />
                  Start Phase 01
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
