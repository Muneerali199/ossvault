# OssVault — Product Hunt Launch Kit

## Links
- **Website:** https://ossvault.xyz
- **GitHub:** https://github.com/Muneerali199/ossvault
- **Maker:** Muneer Ali — https://muneerali.com · Instagram [@muneer.exec](https://www.instagram.com/muneer.exec) · GitHub [Muneerali199](https://github.com/Muneerali199)
- **Topics to pick:** Developer Tools · Open Source · Artificial Intelligence · Productivity · Self-Hosted? (PH list changes — pick closest 4–5)
- **Pricing:** Free
- **Platform:** Web

## Product Hunt fields

**Name:** OssVault

**Tagline (max 60 chars):**
> Kill your SaaS bills with 309 verified open-source tools

**Short description:**
> OssVault is a free directory of 309 verified open-source tools that replace paid SaaS — AI agents, automation, daily-life self-hosted apps, media servers and utilities. Check what runs on your laptop RAM, build a stack and export one ready-to-run docker-compose.yml.

**Long description:**
> Students and indie builders pay ₹4,000–₹10,000/month for tools that have a free, open-source swap.
>
> OssVault is the shortcut:
>
> - **309 hand-checked tools** across AI, agents & code, dev tools, automation, daily life, media, privacy and more
> - **Honest licenses** — every tool is tagged TRUE OSS, COPYLEFT or SOURCE-AVAILABLE, with a plain-English note
> - **Hardware Match** — pick 8GB / 16GB / GPU and instantly see what your laptop can actually run
> - **Stack Builder + Receipt** — select the paid tools you use, see your yearly savings update live
> - **1-click Stack Exporter** — downloads a ready-to-run `docker-compose.yml`, `.env.example` and `README.md`
> - **70 validated Docker snippets** — ports are de-duplicated automatically when you export multiple tools, volumes are declared, and every snippet passes `docker compose config` + a data quality gate
> - **Free Learning Hub** — 13 skill tracks, 180+ free courses (Harvard CS50, freeCodeCamp, Full Stack Open), 12 roadmaps, free APIs, free GPU/cloud credits and a new **Agent Skills & AI Coding Kits** shelf
> - **No signup, no paywall, no ads.** Works offline with the bundled dataset.

## Maker's first comment (copy-paste)

> Hey Product Hunt 👋
>
> I'm Muneer, a student who got tired of paying for every tool just to build projects.
>
> Every "free alternative" list I found was either outdated, had dead links, or hid a source-available license behind the word "open source". So I built OssVault.
>
> **What it does:**
> - 309 verified open-source tools with honest license labels (TRUE OSS / COPYLEFT / SOURCE-AVAILABLE)
> - Tells you what runs on your laptop — 8GB, 16GB or GPU
> - You pick the paid tools you use, it shows your yearly savings, then exports one `docker-compose.yml` that actually runs (ports get de-duplicated automatically)
> - Also has a free learning hub: 180+ courses, roadmaps, free APIs, free GPU credits and the new viral agent-skills shelf
>
> **It's 100% free. No signup. No email wall.**
>
> If you want to contribute, the repo is open: https://github.com/Muneerali199/ossvault — there are `good first issue` tasks waiting.
>
> I'd love your feedback: what tool should I add next? 🙏
>
> — Muneer · [muneerali.com](https://muneerali.com) · [@muneer.exec](https://www.instagram.com/muneer.exec)

## Gallery order (1270×760 PNGs ready in this folder)

1. `01-hero.png` — "Stop renting. Start owning." — 309 tools, live savings receipt
2. `02-stack-builder.png` — pick paid tools, see what you save
3. `03-directory.png` — browse 309 tools with honest license + RAM badges
4. `04-learn.png` — free courses, roadmaps and agent-skills shelf
5. `05-ai-tools.png` — free AI tools page
6. `00-og-image.png` — 1200×630 link preview (use for social posts)
7. `logo-512.png` — square logo

Captions to paste with each image:
- **01:** Every paid tool you use has a free open-source swap. See your yearly savings live.
- **02:** Select what you pay for. OssVault finds the OSS swap and builds your stack.
- **03:** 309 tools with honest license tiers and "can my laptop run it?" hardware match.
- **04:** Free learning hub — 180+ courses, roadmaps, free APIs, GPU credits and agent skills.
- **05:** Free AI tools you can run locally or self-host — no API bills.

## Launch day checklist

- [x] Production build passes (`validate:data` → `typecheck` → `next build`)
- [x] 70 Docker snippets pass `docker compose config` together (unique host ports, volumes declared)
- [x] Live site returns 200 with 309 tools
- [x] OG/Twitter image (`/opengraph-image` → 1200×630 PNG)
- [x] Gallery PNGs (1270×760) + launch copy written
- [ ] Push latest commit so the OG image + metadata are live on ossvault.xyz
- [ ] Verify https://ossvault.xyz/opengraph-image returns 200 image/png after deploy
- [ ] Create/complete Product Hunt maker profile, add website + GitHub + Instagram links
- [ ] Upload gallery in order, set 240×240 thumbnail (logo-512.png)
- [ ] Schedule launch for **12:01 AM PT** (= 1:31 PM IST). Best days: Tue–Thu
- [ ] Post maker comment immediately after launch
- [ ] Share on X, LinkedIn, Instagram story, WhatsApp/college groups (with `00-og-image.png`)
- [ ] Reply to every comment within the first 4 hours
- [ ] Pin a "request a tool" GitHub issue (already pinned: #9)

## Suggested social posts

**X / Twitter:**
> I built OssVault — 309 verified open-source tools that replace paid SaaS.
> Pick what you pay for → see your yearly savings → export one working docker-compose.yml.
> Free, no signup, no paywall.
> Launching today on Product Hunt 👉 [PH link]
> https://ossvault.xyz

**Instagram / LinkedIn:**
> Stop paying the student SaaS tax.
> 309 verified open-source tools. Honest licenses. Laptop RAM check. 1-click Docker export.
> 100% free — no signup.
> Live on Product Hunt today — link in bio 👉 ossvault.xyz

## Quick replies to expected comments

- **"Is it really free?"** — Yes. No signup, no ads, no paywall. The dataset ships with the site and the code is open source.
- **"How are licenses verified?"** — Each repo's own LICENSE file was read and every tool is tagged true-oss / copyleft / source-available, with a plain-English note when there's a catch (e.g. Commons Clause, Elastic License).
- **"Will the exported compose actually run?"** — Every snippet is in our validation gate; ports get de-duplicated on export and the generated file is tested with `docker compose config`. You still need to change placeholder secrets before exposing anything publicly.
- **"Can I contribute?"** — Yes! Issues labelled `good first issue` are on the repo, and adding a tool takes one entry in `src/data/oss-*.ts` + `npm run validate:data`.
