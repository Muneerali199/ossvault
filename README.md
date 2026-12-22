# OssVault

> **Stop paying the student SaaS tax.**  
> License-aware, hardware-matched open-source discovery and China–West OSS vault for student developers.

Built in the open — contributions welcome.

---

## What's Inside (v1.0 MVP)

1. **SaaS Bill Killer (Hero Interactive Receipt)** — Toggle 7 core student SaaS pills (or expand to all 16 paid tools), watch the mechanical `₹/YEAR SAVED` counter tick up in Electric Caution Yellow (`#FACC15`), switch between alternative OSS swaps per tool, and copy/download a shareable thermal receipt PNG (100% client-side via `html-to-image`).
2. **Hardware Match Toggle (`8GB` | `16GB` | `GPU`)** — Sticky top switcher that immediately dims or hides tools your laptop can't safely run.
3. **China OSS Vault (17 Curated Gems)** — RAGFlow, FastGPT, MidScene.js, DB-GPT, AFFiNE, Dify, LobeChat, Cherry Studio, One API, ChatTTS, GPT-SoVITS, MinerU, 1Panel, Casdoor, Apache APISIX, SiYuan, and Halo — each with verified English setup steps and license honesty alerts.
4. **License Honesty Meter** — Flags `TRUE OSS` (MIT/Apache-2.0), `COPYLEFT` (AGPL/GPL/MPL), and `SOURCE-AVAILABLE` (e.g., n8n Sustainable Use, Dify modified Apache-2.0) traps clearly.
5. **Command Palette (`⌘K` / `Ctrl+K`)** — Instant keyboard-first search across every tool, paid anchor, license, RAM tier, and China Vault gem.
6. **Interactive Hover X-Ray + Slide-Over Drawer** — Every card obeys the max-3-data-points rule; hover reveals a 1-click copy terminal install command, and click opens full license notes, GitHub recency, hardware tests, and Docker YAML.
7. **1-Click Stack Exporter** — Generates ready-to-run `docker-compose.yml`, `.env.example`, and `README.md` with shared Postgres wiring and estimated RAM readout.
8. **Community Bounty Board** — Students upvote and submit niche paid SaaS tools they want free OSS swaps for.
9. **Nightly GitHub Honesty Sync** — `scripts/sync-github.mjs` + `.github/workflows/sync-github.yml` refresh live stars, open issues, commit recency, and SPDX licenses on GitHub Actions free tier.
10. **Daily Life & Automation Pack (61 new tools)** — Home Assistant, ESPHome, Changedetection.io, Huginn, ntfy, Apprise, Healthchecks, Kestra, Windmill, Maxun, Skyvern, Mealie, Tandoor, Grocy, Firefly III, Wallos, Spliit, Ghostfolio, wger, Frigate, Ente Photos/Auth, Media servers (*arr, Navidrome, Audiobookshelf, Kavita, Calibre-Web, Jellyseerr), dashboards, note apps, password managers, file transfer and desktop/mobile utilities — with verified licenses, GitHub stats and Docker snippets.
11. **Viral & Trending Pack (43 new tools)** — Dec 2026 GitHub-trending agent skills, coding-agent orchestrators (Orca, T3 Code, Paseo), AI video/design tools (HyperFrames, Concat, FFmpeg Skill, AniDoodle), local AI engines (oMLX, Magnitude, MiniMind), AI security (Shannon, ARTEX, HexStrike, garak) and daily desktop utilities (RustDesk, Gopeed, Prism, Ardia, Ladybird, OpenIdea, WorldMonitor) — plus a new "Agent skills & AI coding kits" resource shelf.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Zero external keys required to run locally — the bundled verified dataset powers everything offline.

## Optional Supabase Wiring (Free Tier)

1. Create a free project on [Supabase](https://supabase.com).
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
3. Copy `.env.example` → `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `GITHUB_TOKEN` as GitHub Actions secrets to enable the nightly honesty sync cron.

---

## Contributing a Verified Swap (PRs Welcome!)

- China ecosystem gem? Add it to [`src/data/oss-china.ts`](src/data/oss-china.ts).
- Automation or daily-life self-hosted tool? Add it to [`src/data/oss-daily-life.ts`](src/data/oss-daily-life.ts).
- Global OSS alternative? Add it to [`src/data/oss-global.ts`](src/data/oss-global.ts).
- Be honest about licenses (`true-oss` vs `copyleft` vs `source-available`) and test real minimum RAM on student hardware before opening a PR.
