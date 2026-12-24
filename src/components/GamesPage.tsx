"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Code2,
  Gamepad2,
  Layers,
  Lightbulb,
  ListChecks,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import type { HardwareProfile } from "@/types/tool";
import {
  CODING_GAMES,
  FEATURED_GAMES,
  GAME_CATEGORIES,
  GAME_GUIDE,
  type CodingGame,
  type GameCategory,
  type GamePrice,
} from "@/data/coding-games";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const JUMP_LINKS = [
  { id: "start-here", label: "Start here" },
  { id: "games", label: "All games" },
  { id: "guide", label: "Small guide" },
];

const GAME_COUNT = CODING_GAMES.length;
const FEATURED_COUNT = FEATURED_GAMES.length;
const FREE_COUNT = CODING_GAMES.filter((game) => game.price === "Free").length;
const LANGUAGE_COUNT = new Set(
  CODING_GAMES.flatMap((game) => game.languages)
).size;

function priceBadgeClass(price: GamePrice) {
  if (price === "Free") {
    return "border-[#4ADE80]/40 bg-[#4ADE80]/15 text-[#86EFAC]";
  }
  if (price === "Free + paid") {
    return "border-[#FACC15]/40 bg-[#FACC15]/10 text-[#FACC15]";
  }
  return "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#FBBF24]";
}

function GameMeta({ game }: { game: CodingGame }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] tracking-[0.08em] uppercase">
      <span
        className={`rounded-full border px-2 py-0.5 font-semibold ${priceBadgeClass(game.price)}`}
      >
        {game.price}
      </span>
      <span className="rounded-full border border-white/[0.1] px-2 py-0.5 text-[#A1A1AA]">
        {game.category}
      </span>
      <span className="rounded-full border border-white/[0.1] px-2 py-0.5 text-[#8F8F98]">
        {game.level}
      </span>
    </div>
  );
}

export function GamesPage() {
  const [hardwareProfile, setHardwareProfile] =
    useState<HardwareProfile>("8gb");
  const [activeCategory, setActiveCategory] = useState<GameCategory | "All">(
    "All"
  );

  const visibleGames =
    activeCategory === "All"
      ? CODING_GAMES
      : CODING_GAMES.filter((game) => game.category === activeCategory);

  return (
    <div id="top" className="min-h-screen bg-[#08080a] text-white">
      <a
        href="#start-here"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#08080a]"
      >
        Skip to coding games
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
              PLAY
            </div>
          </div>

          <div className="relative mx-auto max-w-[1180px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36 lg:pb-20">
            <div className="zb-rise-quick flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4 font-mono text-[10px] tracking-[0.18em] text-[#8F8F98] uppercase">
              <span className="flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                </span>
                Free learning vault · Learn by playing edition
              </span>
              <span className="hidden text-[#8F8F98] md:inline">
                No signup needed for most games.
              </span>
              <span className="hidden items-center gap-1.5 text-[#A1A1AA] sm:flex">
                {GAME_COUNT} games
                <Gamepad2 className="h-3 w-3 text-[#FACC15]" />
              </span>
            </div>

            <h1 className="zb-display mt-10 text-[clamp(2.9rem,9.2vw,8rem)] text-white sm:mt-12">
              <span className="sr-only">Learn coding by playing games.</span>
              <span aria-hidden="true" className="block">
                <span className="zb-line">
                  <span style={{ animationDelay: "0.05s" }}>
                    Learn coding.
                  </span>
                </span>
                <span className="zb-line">
                  <span
                    style={{ animationDelay: "0.17s" }}
                    className="zb-serif text-[#FACC15]"
                  >
                    Play games.
                  </span>
                </span>
              </span>
            </h1>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="zb-rise-quick zb-d2 lg:col-span-7">
                <p className="max-w-xl text-[16px] leading-relaxed text-[#A1A1AA] sm:text-[17px]">
                  {GAME_COUNT} hand-picked games jo asli coding sikhaate hain —
                  Python, JavaScript, CSS, SQL, Git aur logic. {FEATURED_COUNT}{" "}
                  games se shuru karo (order me), phir apna next game choose
                  karo. Neeche chhota guide bhi hai. Most games free hain.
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
                    All courses
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              <div className="zb-rise-quick zb-d3 lg:col-span-5">
                <dl className="grid grid-cols-4 gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f]/80 p-5 backdrop-blur">
                  {[
                    { value: GAME_COUNT, label: "Games" },
                    { value: FREE_COUNT, label: "100% free" },
                    { value: LANGUAGE_COUNT, label: "Skills" },
                    { value: "₹0", label: "To start" },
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

        {/* Featured 4 */}
        <section
          id="start-here"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Trophy className="h-4 w-4" />
                01 / Start here
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ye {FEATURED_COUNT} games pehle khelo.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Sequence me khelo. Pehle CodeCombat ya CheckiO se Python pakdo,
                Human Resource Machine se logic sharp karo, aur Flexbox Froggy
                se CSS layout. Ek game khatam hone par hi next pe jao.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {FEATURED_GAMES.map((game, index) => (
                <article
                  key={game.slug}
                  className="group flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-colors duration-300 hover:border-[#FACC15]/40 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                        Pick {String(index + 1).padStart(2, "0")} /{" "}
                        {String(FEATURED_COUNT).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                        {game.name}
                      </h3>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#FACC15]/25 bg-[#FACC15]/[0.07] text-[#FACC15]">
                      <Gamepad2 className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="mt-3 text-[14.5px] font-medium leading-snug text-[#E4E4E7]">
                    {game.tagline}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                    {game.what}
                  </p>

                  <div className="mt-4">
                    <GameMeta game={game} />
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {game.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#D4D4D8]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-white/[0.07] bg-[#08080a] p-3.5">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                    <p className="text-[12.5px] leading-relaxed text-[#A1A1AA]">
                      <span className="font-semibold text-white">Tip: </span>
                      {game.tip}
                      <span className="mt-1 block font-mono text-[10px] tracking-[0.06em] text-[#8F8F98] uppercase">
                        {game.priceNote}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-end">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={game.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Play ${game.name}`}
                        className="group/play inline-flex flex-1 items-center justify-between gap-2 rounded-full bg-[#FACC15] px-4 py-2.5 text-[13px] font-bold text-[#08080a] transition-colors hover:bg-white"
                      >
                        Play now
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/play:translate-x-0.5 group-hover/play:-translate-y-0.5" />
                      </a>
                      {game.altUrl && (
                        <a
                          href={game.altUrl.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-4 py-2.5 text-[12.5px] font-semibold text-[#E4E4E7] transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                        >
                          {game.altUrl.label}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* All games */}
        <section
          id="games"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <Layers className="h-4 w-4" />
                02 / All {GAME_COUNT} games
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Apna skill choose karo, game khelo.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Har game ka price, level aur language clear likha hai. Paid
                games ko maine alag badge diya hai — free games se shuru karo,
                paise baad me lagao.
              </p>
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
                All · {GAME_COUNT}
              </button>
              {GAME_CATEGORIES.map((category) => {
                const count = CODING_GAMES.filter(
                  (game) => game.category === category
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
              Showing {visibleGames.length} of {GAME_COUNT} games
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleGames.map((game) => (
                <a
                  key={game.slug}
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Play ${game.name} (opens in a new tab)`}
                  className="group flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/45 hover:bg-[#101014]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight text-white transition-colors group-hover:text-[#FACC15]">
                      {game.name}
                    </h3>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#8F8F98] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FACC15]" />
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {game.tagline}
                  </p>
                  <div className="mt-4">
                    <GameMeta game={game} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {game.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#A1A1AA]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-1 flex-col justify-end">
                    <p className="border-l-2 border-[#FACC15]/50 pl-3 text-[12.5px] leading-relaxed text-[#D4D4D8]">
                      {game.tip}
                    </p>
                    <p className="mt-3 font-mono text-[10px] tracking-[0.06em] text-[#8F8F98]">
                      {game.priceNote}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {visibleGames.length === 0 && (
              <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0c0c0f] p-6 text-sm text-[#A1A1AA]">
                No games in this category yet. Try “All”.
              </div>
            )}
          </div>
        </section>

        {/* Small guide */}
        <section
          id="guide"
          className="scroll-mt-28 border-t border-white/[0.08] py-14 sm:py-24"
        >
          <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
                <ListChecks className="h-4 w-4" />
                03 / Small guide
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Games se sach me seekhne ka tarika.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                Game khelna easy hai, usse skill banana thoda plan maangta hai.
                Ye {GAME_GUIDE.length} steps follow karo — zyada kuch nahi
                chahiye.
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {GAME_GUIDE.map((item) => (
                <li
                  key={item.step}
                  className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FACC15]/30 font-mono text-[10px] tracking-[0.16em] text-[#FACC15]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-[16px] font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                  <Target className="h-3.5 w-3.5" />
                  What to pick first
                </p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    { goal: "CSS layout", pick: "Flexbox Froggy → Grid Garden" },
                    { goal: "Python basics", pick: "CodeCombat → CheckiO → The Farmer Was Replaced" },
                    { goal: "JavaScript", pick: "Untrusted → Elevator Saga → Bitburner" },
                    { goal: "Logic before code", pick: "Human Resource Machine → Shenzhen I/O" },
                    { goal: "Terminal and Git", pick: "OverTheWire Bandit → Learn Git Branching → Vim Adventures" },
                    { goal: "SQL", pick: "SQL Murder Mystery" },
                  ].map((row) => (
                    <li
                      key={row.goal}
                      className="flex flex-col gap-1 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <span className="flex items-center gap-2 text-[13px] font-semibold text-white">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#4ADE80]" />
                        {row.goal}
                      </span>
                      <span className="pl-5 text-[12.5px] text-[#A1A1AA] sm:pl-0 sm:text-right">
                        {row.pick}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#FACC15]/25 bg-[#FACC15]/[0.05] p-5 sm:p-6">
                <div>
                  <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#FACC15] uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    One rule
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Game khatam? Ek project banao.
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#A1A1AA]">
                    Jab game ka last level clear ho jaye, to usi idea ko bina
                    game ke banao — chhota sa. Flexbox Froggy ke baad ek navbar.
                    Elevator Saga ke baad ek todo app. Yahi se game ki knowledge
                    real skill banti hai.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="/frontend"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors hover:bg-white"
                  >
                    <Code2 className="h-4 w-4" />
                    Frontend roadmap
                  </a>
                  <a
                    href="/learn"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Free courses
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#start-here"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-white/[0.14] px-5 text-sm font-semibold text-white transition-colors hover:border-[#FACC15]/60 hover:text-[#FACC15]"
                  >
                    <Zap className="h-4 w-4" />
                    Start playing
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
