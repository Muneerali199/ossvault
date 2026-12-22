# ZeroBill.dev — Google Analytics + Traffic / Scaling Plan

This is the working plan for analytics, high traffic and the database stack.
Numbers for prices and free-tier limits are estimates — confirm on each vendor's
pricing page before you buy.

---

## 1. Google Analytics 4 (already wired)

The app ships a consent-gated GA4 integration:

- `src/components/Analytics.tsx` loads `gtag.js` only after the visitor clicks
  **Accept all** in the cookie banner (`zb_cookie_consent=all`).
- Clicking **Essential only** sets `ga-disable-<ID>` and blocks all analytics.
- `src/lib/analytics.ts` exposes `trackEvent()` and `trackPageView()`.
- Page views are sent manually (`send_page_view: false`) so SPA navigations
  between `/`, `/learn` and `/ai-tools` are counted once each.
- All external links (courses, free APIs, GPU, GitHub) are tracked as
  `outbound_click` with domain + text.

### Turn it on

1. Create a GA4 property at <https://analytics.google.com> → copy the
   **Measurement ID** (`G-XXXXXXXXXX`).
2. Add it to `.env.local` (and to your host's env vars):

   ```bash
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

3. Restart/redeploy. Open GA4 **Reports → Realtime** and accept cookies on the
   site to confirm the page view appears.

Without the env var the component renders nothing — zero extra scripts.

### Events currently tracked

| Event | Where | Key params |
| --- | --- | --- |
| `page_view` | every route change | `page_path` |
| `toggle_paid_tool` | hero pills | `tool`, `active` |
| `cta_click` | hero / navbar CTAs | `label`, `location` |
| `click_contribute_github` | hero contribute pill | `location` |
| `open_search` | navbar search | `location` |
| `tool_open` | tool cards | `tool`, `category`, `source` |
| `copy_install_command` | tool card copy | `tool` |
| `toggle_stack_tool` | tool card stack button | `tool`, `added` |
| `export_copy` / `export_download` / `stack_export` | stack exporter | `file`, `tool_count` |
| `auth_prompt_open` / `sign_up` / `login` | projects showcase | `method` |
| `project_published` / `project_deleted` | projects showcase | `stack_tags` |
| `outbound_click` | any external link | `link_domain`, `link_url`, `page_path` |

Mark `sign_up`, `project_published` and `stack_export` as key events in GA4.

### Privacy

The cookie banner copy already discloses analytics and only enables it on
**Accept all**. No ads or cross-site tracking is added.

---

## 2. Current architecture (what scales well already)

- `/`, `/learn`, `/ai-tools` are statically prerendered Next.js pages.
- 155 tools, 60 courses, 144 free resources and 78 swaps are bundled JSON — no
  database query on page load.
- User-generated data is small and low-write: auth sessions and projects
  (Supabase), bounties (localStorage / optional Supabase), votes.
- This means 95%+ of traffic can be served from CDN cache without touching a
  database.

---

## 3. Traffic plan

### Phase 0 — Launch (0 → 10k daily visits) — ₹0

1. **Put Cloudflare in front** of the host (Vercel or any host).
   - Proxy ON, SSL mode **Full (strict)**.
   - Enable Brotli, early hints, HTTP/3, 0-RTT.
   - Cache Rules: cache static assets (`/_next/static/*`, fonts, images)
     for 1 year, immutable. Add a rule to cache HTML on `/` and `/learn` for
     5–10 minutes with **stale-while-revalidate** so bursts hit the edge.
   - Free managed WAF + **Bot Fight Mode**.
   - Rate-limit rule: 120 requests/min per IP on `/learn*` and `/ai-tools*`
     (block or challenge) to stop crawler floods.
2. **Keep everything static** — no SSR on page requests, no DB calls on load.
3. **Supabase Free** is enough for auth + projects at this size; enable
   **Turnstile captcha** in Supabase Auth settings (free).
4. **Upstash Redis (free)** for rate limits later; not required on day one.
5. **Observability:** GA4 + Cloudflare Web Analytics (free, cookieless) +
   Sentry free tier for client errors.

### Phase 1 — Growth (10k → 100k daily visits) — roughly $25–60 / month

1. **Hosting:** Vercel Pro ($20/mo) **or** Cloudflare Workers Paid ($5/mo)
   if you want everything on one CDN bill. Static pages stay on the edge.
2. **Cache HTML at the edge** (most important lever):
   - `Cache-Control: public, s-maxage=600, stale-while-revalidate=86400` on
     `/` and `/learn`. Deploy = purge cache.
   - Never cache authenticated responses (projects POST/DELETE).
3. **Database:** Supabase Pro ($25/mo) with:
   - **Supavisor transaction pooler** (port 6543) for server-side queries.
   - One **read replica** (paid add-on) if project/bounty reads get hot.
   - Indexes on `projects (created_at desc)`, `projects (owner_id)` and a GIN
     index on `stack` for tag filtering.
4. **Traffic control at the edge (Cloudflare):**
   - Rate limiting: 10 POST/min per IP on auth endpoints, 5 project
     submissions / 10 min per user.
   - Turnstile on login, signup and project submit.
   - WAF rule: challenge requests with no `Accept-Language` or known scraper
     user agents hitting `/learn` in bursts.
5. **Upstash Redis ($0–10/mo)**:
   - `@upstash/ratelimit` for login/submit endpoints (sliding window).
   - Cache the project feed JSON for 30–60 seconds; invalidate on publish.
   - Counters for upvotes/views so hot rows are not updated on every click.
6. **Queue slow work:** Upstash QStash or Inngest free tier for emails,
   webhooks and the nightly GitHub sync instead of running it inline.
7. **Storage:** move project screenshots/OG images to **Cloudflare R2**
   (10GB free, zero egress). Keep avatars in Supabase Storage if you prefer.
8. **Load test before launch spikes:** run `k6` (already in the tools dataset)
   against `/`, `/learn`, `/ai-tools` at 500–2000 virtual users; aim for
   p95 < 300ms from cache and 0 errors.

### Phase 2 — Scale (100k → 1M+ daily visits)

- Serve HTML + project feed from CDN with long stale-while-revalidate and
  purge-on-deploy; origin sees <1% of requests.
- Move primary Postgres to **Neon** (autoscaling, branching, read replicas,
  pay-per-use) or add Supabase read replicas + compute add-ons.
- Move analytics/event writes out of Postgres: GA4 + optional BigQuery export
  or Plausible; keep operational tables lean.
- Partition or archive old rows (`projects`, `clone_bounties`) yearly.
- Add a second cache region / multi-region read replicas; put write endpoints
  behind a queue.
- Alerting: Better Stack or UptimeRobot on `/` and Supabase health, Sentry
  performance budgets, Cloudflare analytics for cache hit ratio and 5xx.

---

## 4. Best database + companions (recommendation)

**Primary database: PostgreSQL. Do not switch to NoSQL for this app.**

Why: the data is relational (users → projects → stack tags), auth + RLS are
already built on Supabase Postgres, and Postgres gives constraints, full-text
search, JSONB and GIN indexes when the catalog grows.

Pick one:

| Option | Best for | Notes |
| --- | --- | --- |
| **Supabase Postgres** (recommended to start) | Fastest path today | Auth, storage, RLS, realtime and the existing `schema.sql` already work. Free → Pro $25/mo → add read replica + compute when needed. |
| **Neon** (recommended at high, spiky traffic) | Serverless scaling | Autoscaling, scale-to-zero, branching, cheap read replicas, usage-based pricing. Pair with Supabase Auth (or Clerk) if you move the DB only. |

**Use alongside it:**

1. **Upstash Redis** — serverless Redis for rate limiting, cached project feed,
   hot counters (votes), idempotency keys. Pay per request, free tier is
   plenty to start. (Alternatively Cloudflare KV if you stay all-Cloudflare.)
2. **Cloudflare R2** — object storage for images/screenshots/exports;
   S3-compatible, 10GB free, **zero egress fees**.
3. **Cloudflare (proxy + WAF + cache + Turnstile)** — traffic control layer in
   front of everything, even if you host on Vercel.
4. **Upstash QStash / Inngest** — background jobs, retries, scheduled sync.
5. **GA4 + Sentry + Cloudflare Analytics** — product analytics, errors, cache
   and traffic visibility.
6. **Meilisearch** (only when catalog is 10x bigger) — replace client-side
   search when tools/resources exceed a few thousand entries.

**Recommended stack to ship right now:**

```
Cloudflare (CDN · WAF · rate limit · Turnstile)
        │
        ▼
Vercel or Cloudflare Workers  ──  static Next.js pages + cached HTML
        │
        ├── Supabase Postgres (Auth · RLS · projects)   ← start here
        │        or Neon Postgres when traffic spikes
        ├── Upstash Redis (rate limit · feed cache · counters)
        ├── Cloudflare R2 (images · zero egress)
        └── GA4 + Sentry + Cloudflare Analytics
```

---

## 4.0 Neon Postgres — implemented

The community showcase and accounts now run on **Neon Postgres** (`neon.ts`,
branch `production`, region `ap-south-1`), not Supabase:

- Driver: `@neondatabase/serverless` HTTP `neon()` using pooled `DATABASE_URL`
  (`src/lib/db.ts`) — one-shot queries, serverless friendly, no socket pool.
- Schema: `db/schema.sql` → `zb_users`, `zb_sessions`, `zb_projects` (+ seed
  project and indexes, including a GIN index on `stack`). Apply with
  `npm run db:migrate` (uses the direct `DATABASE_URL_UNPOOLED` connection).
- Auth: own email/password accounts (scrypt hashes, sha256-hashed session
  tokens, httpOnly `zb_session` cookie, 30-day expiry) in
  `src/lib/auth-server.ts` and `/api/auth/*`.
- Projects: `/api/projects` (public GET, authenticated POST/DELETE with owner
  checks and server-side rate limiting).
- Health: `GET /api/db/health` → `{ configured, ok, driver: "neon-http" }`.
- Supabase is no longer used by the app code (local browser demo mode remains
  only as fallback when the API/database is unreachable).

## 4.1 Upstash Redis — implemented

- `src/lib/redis.ts` — server-only `@upstash/redis` client from
  `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (null when unset, so
  local dev still runs).
- `src/lib/ratelimit.ts` — `@upstash/ratelimit` sliding windows:
  `project_submit` 5 / 10 min, `auth_attempt` 10 / min, `api` 60 / min.
  Falls back to an in-memory limiter if Upstash is unreachable.
- `POST /api/rate-limit` — used by project publishing and login/signup
  (returns 429 + `Retry-After` when throttled).
- `GET /api/redis/health` — returns `{ configured, ok, backend }` for uptime
  checks.
- Database created: `zerobill` (Upstash free plan, primary region
  `ap-south-1` Mumbai). Credentials live only in `.env` (git-ignored).

## 5. Database changes already added

`supabase/schema.sql` now has:

```sql
CREATE INDEX IF NOT EXISTS idx_projects_owner_id ON projects (owner_id);
CREATE INDEX IF NOT EXISTS idx_projects_stack_gin ON projects USING GIN (stack);
```

Apply the schema in Supabase SQL Editor, then create the `projects` table
policies as already written (public read, insert/delete only by owner).

When writes grow, add this rate-limit check at the edge (Upstash):

```ts
const ratelimit = new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, "10 m") });
const { success } = await ratelimit.limit(`project:${user.id}`);
if (!success) return new Response("Slow down", { status: 429 });
```

---

## 6. Cost sketch (estimates, USD/month)

| Stage | Hosting | DB | Cache/Edge | Total |
| --- | --- | --- | --- | --- |
| Launch | Vercel Hobby $0 | Supabase Free $0 | Cloudflare Free $0 | **$0** |
| Growth | Vercel Pro $20 | Supabase Pro $25 | Cloudflare Free / Upstash $0–10 | **~$45–55** |
| High traffic | Workers Paid $5 + Cloudflare Pro $20 | Neon usage ~$50–150 + replica | Upstash ~$20–50, R2 ~$5 | **~$150–300** |

---

## 7. Launch checklist

- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID` set in production env + GA4 key events marked.
- [ ] Cloudflare proxy ON, SSL Full (strict), cache rule for HTML, Bot Fight Mode ON.
- [ ] Supabase schema applied (projects + indexes), Turnstile enabled, Supavisor pooler used.
- [ ] Rate limits configured for auth + project submit (Cloudflare + Upstash).
- [ ] Upstash Redis + feed cache wired when projects/bounties start getting reads.
- [ ] k6 load test: /, /learn, /ai-tools at 1k virtual users, p95 < 300ms.
- [ ] Uptime + error alerts (Better Stack / Sentry) enabled.
