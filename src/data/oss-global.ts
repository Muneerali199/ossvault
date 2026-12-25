import type { OssTool } from "@/types/tool";

/**
 * Global OSS Verified Swaps — Battle-tested alternatives covering the full
 * student developer stack, with zero fake-free surprises.
 */
export const GLOBAL_OSS_TOOLS: OssTool[] = [
  {
    slug: "continue-dev",
    name: "Continue.dev",
    tagline: "Open-source AI code assistant inside VS Code & JetBrains (BYO model).",
    category: "Agents & Code",
    replacesSlugs: ["cursor-pro", "github-copilot"],
    replacesDisplay: "Cursor Pro / Copilot",
    estimatedSavingsInr: 1650,
    githubUrl: "https://github.com/continuedev/continue",
    websiteUrl: "https://continue.dev",
    githubStars: 26900,
    openIssues: 610,
    lastCommitAt: "2026-12-20T19:00:00Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Pure Apache-2.0. Plug in local Ollama, free Gemini Flash, or Groq keys.",
    isChinaOss: false,
    originRegion: "Global OSS · San Francisco",
    minRamGb: 4,
    storageGb: 0.3,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (API) / 16GB local",
    testedHardware: ["MacBook Air M1 / 8GB", "Windows i5 / 8GB VS Code"],
    selfHostCostNote: "₹0 extension (pair with free Ollama or API tier)",
    installCommand: "code --install-extension Continue.continue",
    englishSetupSteps: [
      "Install the Continue extension in VS Code or JetBrains.",
      "Click the gear icon to open config.yaml.",
      "Connect Ollama (qwen2.5-coder:7b) locally or Gemini/Groq free API.",
      "Use Cmd+L for chat and Cmd+I for inline diff edits just like Cursor.",
    ],
  },
  {
    slug: "hoppscotch",
    name: "Hoppscotch",
    tagline: "Blazing-fast open-source API development ecosystem (Web, CLI & Desktop).",
    category: "DevTools",
    replacesSlugs: ["postman"],
    replacesDisplay: "Postman",
    estimatedSavingsInr: 1200,
    githubUrl: "https://github.com/hoppscotch/hoppscotch",
    websiteUrl: "https://hoppscotch.io",
    githubStars: 71800,
    openIssues: 310,
    lastCommitAt: "2026-12-20T15:30:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT license. Built in India, loved globally.",
    isChinaOss: false,
    originRegion: "Global OSS · India-Born",
    minRamGb: 4,
    storageGb: 0.2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Web)",
    testedHardware: ["Any browser / 4GB laptop", "MacBook Air M1 / 8GB"],
    selfHostCostNote: "₹0 on web app or Docker",
    installCommand: "npx @hoppscotch/cli --version",
    englishSetupSteps: [
      "Open hoppscotch.io immediately with zero account required, or self-host via Docker.",
      "Import existing Postman v2.1 JSON collections in 1 click.",
      "Test REST, GraphQL, WebSocket, SSE & gRPC endpoints effortlessly.",
    ],
    dockerServiceName: "hoppscotch",
    dockerPort: 3005,
    dockerServiceSnippet: `  hoppscotch:
    image: hoppscotch/hoppscotch:latest
    container_name: zb-hoppscotch
    restart: unless-stopped
    depends_on:
      hoppscotch-db:
        condition: service_healthy
      hoppscotch-migrate:
        condition: service_completed_successfully
    ports:
      - "3005:3000"
      - "3170:3170"
    environment:
      - DATABASE_URL=postgresql://postgres:testpass@hoppscotch-db:5432/hoppscotch?connect_timeout=300
      - DATA_ENCRYPTION_KEY=0123456789abcdef0123456789abcdef
      - WHITELISTED_ORIGINS=http://localhost:3005,http://localhost:3170,app://localhost_3200,app://hoppscotch
      - VITE_BASE_URL=http://localhost:3005
      - VITE_SHORTCODE_BASE_URL=http://localhost:3005
      - VITE_ADMIN_URL=http://localhost:3005
      - VITE_BACKEND_GQL_URL=http://localhost:3170/graphql
      - VITE_BACKEND_WS_URL=ws://localhost:3170/graphql
      - VITE_BACKEND_API_URL=http://localhost:3170/v1
      - ENABLE_SUBPATH_BASED_ACCESS=false
  hoppscotch-migrate:
    image: hoppscotch/hoppscotch:latest
    container_name: zb-hoppscotch-migrate
    restart: "no"
    depends_on:
      hoppscotch-db:
        condition: service_healthy
    environment:
      - DATABASE_URL=postgresql://postgres:testpass@hoppscotch-db:5432/hoppscotch?connect_timeout=300
    command: ["sh", "-c", "pnpm exec prisma migrate deploy"]
  hoppscotch-db:
    image: postgres:15
    container_name: zb-hoppscotch-db
    restart: unless-stopped
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=testpass
      - POSTGRES_DB=hoppscotch
    volumes:
      - hoppscotch_pg_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d hoppscotch"]
      interval: 5s
      timeout: 5s
      retries: 10`,
    dockerEnvExample: `HOPPSCOTCH_URL=http://localhost:3005`,
  },
  {
    slug: "bruno",
    name: "Bruno",
    tagline: "Offline-first, Git-friendly API client storing requests as plain text files.",
    category: "DevTools",
    replacesSlugs: ["postman"],
    replacesDisplay: "Postman Teams",
    estimatedSavingsInr: 1200,
    githubUrl: "https://github.com/usebruno/bruno",
    websiteUrl: "https://www.usebruno.com",
    githubStars: 33400,
    openIssues: 540,
    lastCommitAt: "2026-12-19T18:00:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT core. Zero forced cloud login or team seat traps.",
    isChinaOss: false,
    originRegion: "Global OSS · India-Born",
    minRamGb: 4,
    storageGb: 0.2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (Native)",
    testedHardware: ["MacBook Air M1 / 8GB", "Windows i3 / 4GB"],
    selfHostCostNote: "₹0 forever — stores .bru files in your Git repo",
    installCommand: "brew install --cask bruno",
    englishSetupSteps: [
      "Install Bruno desktop app via brew/winget/apt.",
      "Create a collection inside your project repo folder.",
      "Commit and review API changes directly in GitHub PRs.",
    ],
  },
  {
    slug: "appflowy",
    name: "AppFlowy",
    tagline: "Rust + Flutter Notion alternative you fully own and run offline.",
    category: "Productivity",
    replacesSlugs: ["notion-plus"],
    replacesDisplay: "Notion Plus",
    estimatedSavingsInr: 850,
    githubUrl: "https://github.com/AppFlowy-IO/AppFlowy",
    websiteUrl: "https://appflowy.io",
    githubStars: 62500,
    openIssues: 420,
    lastCommitAt: "2026-12-20T09:00:00Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 copyleft — totally free for personal/team use; disclose forks if modified & hosted publicly.",
    isChinaOss: false,
    originRegion: "Global OSS · Singapore",
    minRamGb: 4,
    storageGb: 0.4,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK",
    testedHardware: ["MacBook Air M1 / 8GB", "Windows i5 / 8GB"],
    selfHostCostNote: "₹0 native desktop (no Electron bloat)",
    installCommand: "brew install --cask appflowy",
    englishSetupSteps: [
      "Install native AppFlowy app (macOS, Windows, Linux, iOS, Android).",
      "Import your Notion workspace export zip.",
      "Enjoy snappy Rust-backed databases, Kanban boards & docs offline.",
    ],
  },
  {
    slug: "coolify",
    name: "Coolify",
    tagline: "Self-hostable Vercel + Heroku + Netlify with Git push deploys & SSL.",
    category: "Cloud",
    replacesSlugs: ["vercel-pro"],
    replacesDisplay: "Vercel Pro / Heroku",
    estimatedSavingsInr: 1650,
    githubUrl: "https://github.com/coollabsio/coolify",
    websiteUrl: "https://coolify.io",
    githubStars: 41200,
    openIssues: 380,
    lastCommitAt: "2026-12-21T00:30:00Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Pure Apache-2.0. Host unlimited Next.js, Node, Python & Postgres apps on one VPS.",
    isChinaOss: false,
    originRegion: "Global OSS · Europe",
    minRamGb: 4,
    storageGb: 2.0,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB VPS OK",
    testedHardware: ["Hetzner CX22 / 4GB", "Oracle Cloud Free ARM"],
    selfHostCostNote: "₹0 software · ~₹400/mo VPS or Oracle Free",
    installCommand: "curl -fsSL https://cdn.coollabs.io/coolify/install.sh | bash",
    englishSetupSteps: [
      "Spin up a 2 vCPU / 2–4GB RAM VPS (or Oracle Cloud Always Free ARM).",
      "Run the 1-line Coolify installer script over SSH.",
      "Connect GitHub App for auto-deploy on push with automatic Traefik SSL.",
    ],
  },
  {
    slug: "supabase",
    name: "Supabase",
    tagline: "Postgres database, Auth, Realtime, Storage & Edge Functions in one stack.",
    category: "Database",
    replacesSlugs: ["firebase-auth0"],
    replacesDisplay: "Firebase / Auth0",
    estimatedSavingsInr: 2100,
    githubUrl: "https://github.com/supabase/supabase",
    websiteUrl: "https://supabase.com",
    githubStars: 82900,
    openIssues: 840,
    lastCommitAt: "2026-12-21T05:15:00Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 core. Escape vendor lock-in with real PostgreSQL.",
    isChinaOss: false,
    originRegion: "Global OSS · Singapore / SF",
    minRamGb: 8,
    storageGb: 5.0,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Docker)",
    testedHardware: ["MacBook Air M1 / 8GB", "Free hosted tier (500MB)"],
    selfHostCostNote: "₹0 on Supabase Free Tier or local Docker",
    installCommand: "npx supabase init && npx supabase start",
    englishSetupSteps: [
      "Run npx supabase start inside any repo with Docker Desktop running.",
      "Open Studio at http://localhost:54323 for SQL editor, Auth & Storage.",
      "Or deploy the managed free tier with zero local RAM cost.",
    ],
  },
  {
    slug: "pocketbase",
    name: "PocketBase",
    tagline: "Single-file Go backend with embedded SQLite, Auth, Realtime & Admin UI.",
    category: "Database",
    replacesSlugs: ["firebase-auth0"],
    replacesDisplay: "Firebase / Backend-as-a-Service",
    estimatedSavingsInr: 2100,
    githubUrl: "https://github.com/pocketbase/pocketbase",
    websiteUrl: "https://pocketbase.io",
    githubStars: 47200,
    openIssues: 42,
    lastCommitAt: "2026-12-18T14:20:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT license. Zero Docker overhead — runs in ~20MB RAM.",
    isChinaOss: false,
    originRegion: "Global OSS · Europe",
    minRamGb: 4,
    storageGb: 0.1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (20MB RAM!)",
    testedHardware: ["Any laptop since 2015", "₹300/mo 1GB VPS"],
    selfHostCostNote: "₹0 — single 40MB binary handles 10k+ req/s",
    installCommand: "brew install pocketbase && pocketbase serve",
    englishSetupSteps: [
      "Download or brew install the single pocketbase binary.",
      "Run ./pocketbase serve and open http://127.0.0.1:8090/_/.",
      "Define collections, OAuth2 providers, and file uploads in 2 minutes.",
    ],
    dockerServiceName: "pocketbase",
    dockerPort: 8090,
    dockerServiceSnippet: `  pocketbase:
    image: ghcr.io/muchobien/pocketbase:latest
    container_name: zb-pocketbase
    restart: unless-stopped
    ports:
      - "8090:8090"
    volumes:
      - pocketbase_data:/pb_data`,
  },
  {
    slug: "glitchtip",
    name: "GlitchTip",
    tagline: "Lightweight Sentry SDK-compatible error tracking & uptime monitor.",
    category: "Monitoring",
    replacesSlugs: ["sentry"],
    replacesDisplay: "Sentry",
    estimatedSavingsInr: 2200,
    githubUrl: "https://gitlab.com/glitchtip/glitchtip-backend",
    websiteUrl: "https://glitchtip.com",
    githubStars: 4800,
    openIssues: 95,
    lastCommitAt: "2026-12-19T11:30:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT license. Drop-in replacement for @sentry/* SDKs without Sentry's BSL restrictions.",
    isChinaOss: false,
    originRegion: "Global OSS",
    minRamGb: 4,
    storageGb: 1.0,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB RAM OK",
    testedHardware: ["MacBook Air M1 / 8GB", "2GB VPS"],
    selfHostCostNote: "₹0 self-hosted (much lighter than self-hosted Sentry)",
    installCommand: "docker run -p 8001:8000 glitchtip/glitchtip",
    englishSetupSteps: [
      "Start GlitchTip with the shared Postgres service in docker-compose.yml.",
      "Create a project and copy its DSN.",
      "Paste that DSN directly into your existing @sentry/nextjs config — zero code rewrite.",
    ],
    dockerServiceName: "glitchtip",
    dockerPort: 8001,
    dockerServiceSnippet: `  glitchtip:
    image: glitchtip/glitchtip:latest
    container_name: zb-glitchtip
    restart: unless-stopped
    ports:
      - "8001:8000"
    environment:
      - DATABASE_URL=postgres://\${POSTGRES_USER:-ossvault}:\${POSTGRES_PASSWORD:-change-me-in-env}@ossvault-postgres:5432/\${POSTGRES_DB:-ossvault}
      - SECRET_KEY=\${GLITCHTIP_SECRET:-replace-with-random-secret}
      - ENABLE_OPEN_USER_REGISTRATION=true`,
    dockerEnvExample: `GLITCHTIP_SECRET=replace-with-long-random-string`,
  },
  {
    slug: "plane",
    name: "Plane",
    tagline: "Crisp open-source Linear & Jira replacement with cycles, modules & pages.",
    category: "Productivity",
    replacesSlugs: ["linear", "jira"],
    replacesDisplay: "Linear / Jira",
    estimatedSavingsInr: 650,
    githubUrl: "https://github.com/makeplane/plane",
    websiteUrl: "https://plane.so",
    githubStars: 35800,
    openIssues: 480,
    lastCommitAt: "2026-12-20T16:00:00Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free for teams to self-host; commercial enterprise modules sold separately.",
    isChinaOss: false,
    originRegion: "Global OSS · India-Born",
    minRamGb: 8,
    storageGb: 3.5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK",
    testedHardware: ["MacBook Air M1 / 8GB", "4GB VPS"],
    selfHostCostNote: "₹0 self-hosted community edition",
    installCommand: "curl -fsSL https://raw.githubusercontent.com/makeplane/plane/master/deploy/selfhost/install.sh | sh",
    englishSetupSteps: [
      "Run the official self-host install script or Docker Compose stack.",
      "Open http://localhost and create your student startup workspace.",
      "Import issues from GitHub, Jira, or Linear CSV.",
    ],
  },
  {
    slug: "n8n",
    name: "n8n",
    tagline: "Visual workflow automation & AI agent builder with 400+ integrations.",
    category: "Automation",
    replacesSlugs: ["zapier"],
    replacesDisplay: "Zapier / Make",
    estimatedSavingsInr: 1600,
    githubUrl: "https://github.com/n8n-io/n8n",
    websiteUrl: "https://n8n.io",
    githubStars: 95400,
    openIssues: 530,
    lastCommitAt: "2026-12-21T03:45:00Z",
    licenseType: "Sustainable Use",
    licenseTier: "source-available",
    licenseNote: "HONESTY ALERT: Sustainable Use License (NOT OSI open source). Free for internal/student workflows, cannot resell as hosted automation SaaS.",
    isChinaOss: false,
    originRegion: "Global OSS · Berlin",
    minRamGb: 4,
    storageGb: 1.0,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB RAM OK",
    testedHardware: ["MacBook Air M1 / 8GB", "2GB VPS"],
    selfHostCostNote: "₹0 self-hosted (unlimited executions!)",
    installCommand: "npx n8n",
    englishSetupSteps: [
      "Run `npx n8n` locally (or via Docker Compose) for instant workflow UI.",
      "Open http://localhost:5678 and build your webhook / cron / AI agent flow.",
      "Export workflows as JSON and version-control them in Git.",
    ],
    dockerServiceName: "n8n",
    dockerPort: 5678,
    dockerServiceSnippet: `  n8n:
    image: docker.n8n.io/n8nio/n8n:latest
    container_name: zb-n8n
    restart: unless-stopped
    ports:
      - "5678:5678"
    environment:
      - GENERIC_TIMEZONE=Asia/Kolkata
      - TZ=Asia/Kolkata
    volumes:
      - n8n_data:/home/node/.n8n`,
  },
  {
    slug: "activepieces",
    name: "Activepieces",
    tagline: "Truly MIT-licensed Zapier alternative with AI pieces & clean builder.",
    category: "Automation",
    replacesSlugs: ["zapier"],
    replacesDisplay: "Zapier / Make (MIT)",
    estimatedSavingsInr: 1600,
    githubUrl: "https://github.com/activepieces/activepieces",
    websiteUrl: "https://www.activepieces.com",
    githubStars: 14100,
    openIssues: 210,
    lastCommitAt: "2026-12-20T14:15:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT core — embed or commercialize workflows freely unlike n8n.",
    isChinaOss: false,
    originRegion: "Global OSS",
    minRamGb: 4,
    storageGb: 1.2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB RAM OK",
    testedHardware: ["MacBook Air M1 / 8GB", "4GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker run -d -p 8080:80 -e AP_FRONTEND_URL=http://localhost:8080 activepieces/activepieces:latest",
    englishSetupSteps: [
      "Run via Docker on port 8080.",
      "Pick a trigger (Webhook, GitHub, Cron, Gmail) and stack actions.",
      "Use custom TypeScript code steps when you need full control.",
    ],
    dockerServiceName: "activepieces",
    dockerPort: 8080,
    dockerServiceSnippet: `  activepieces:
    image: activepieces/activepieces:latest
    container_name: zb-activepieces
    restart: unless-stopped
    ports:
      - "8080:80"
    environment:
      - AP_DB_TYPE=SQLITE3
      - AP_FRONTEND_URL=http://localhost:8080
      - AP_ENCRYPTION_KEY=\${AP_ENCRYPTION_KEY:-0123456789abcdef0123456789abcdef}
      - AP_JWT_SECRET=\${AP_JWT_SECRET:-replace-with-jwt-secret}
    volumes:
      - activepieces_data:/root/.activepieces`,
    dockerEnvExample: `AP_ENCRYPTION_KEY=0123456789abcdef0123456789abcdef\nAP_JWT_SECRET=replace-with-random-secret`,
  },
  {
    slug: "umami",
    name: "Umami",
    tagline: "Cookie-free, GDPR-compliant analytics dashboard under 2KB script tag.",
    category: "Analytics",
    replacesSlugs: ["mixpanel", "google-analytics"],
    replacesDisplay: "Google Analytics / Mixpanel",
    estimatedSavingsInr: 2000,
    githubUrl: "https://github.com/umami-software/umami",
    websiteUrl: "https://umami.is",
    githubStars: 26300,
    openIssues: 140,
    lastCommitAt: "2026-12-20T09:50:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT license. Zero cookie consent banner needed.",
    isChinaOss: false,
    originRegion: "Global OSS · San Francisco",
    minRamGb: 4,
    storageGb: 0.6,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB RAM OK",
    testedHardware: ["1GB VPS", "MacBook Air M1 / 8GB"],
    selfHostCostNote: "₹0 self-hosted (or free cloud tier: 100k events/mo)",
    installCommand: "docker run -p 3002:3000 -e DATABASE_URL=postgres://... ghcr.io/umami-software/umami:postgresql-latest",
    englishSetupSteps: [
      "Boot Umami linked to the shared ossvault-postgres container.",
      "Log in (admin / umami — change immediately) and add your site domain.",
      "Drop the tiny 2KB tracking script into your Next.js layout.tsx.",
    ],
    dockerServiceName: "umami",
    dockerPort: 3002,
    dockerServiceSnippet: `  umami:
    image: ghcr.io/umami-software/umami:postgresql-latest
    container_name: zb-umami
    restart: unless-stopped
    ports:
      - "3002:3000"
    environment:
      - DATABASE_URL=postgres://\${POSTGRES_USER:-ossvault}:\${POSTGRES_PASSWORD:-change-me-in-env}@ossvault-postgres:5432/\${POSTGRES_DB:-ossvault}
      - APP_SECRET=\${UMAMI_SECRET:-replace-with-umami-secret}`,
    dockerEnvExample: `UMAMI_SECRET=replace-with-random-secret`,
  },
  {
    slug: "budibase",
    name: "Budibase",
    tagline: "Build internal CRUD admin panels, forms & dashboards in minutes.",
    category: "DevTools",
    replacesSlugs: ["retool"],
    replacesDisplay: "Retool",
    estimatedSavingsInr: 1500,
    githubUrl: "https://github.com/Budibase/budibase",
    websiteUrl: "https://budibase.com",
    githubStars: 24700,
    openIssues: 290,
    lastCommitAt: "2026-12-20T12:20:00Z",
    licenseType: "GPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "GPL-3.0 — free for internal tools & student admin apps.",
    isChinaOss: false,
    originRegion: "Global OSS · Belfast",
    minRamGb: 8,
    storageGb: 2.5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK",
    testedHardware: ["MacBook Air M1 / 8GB", "4GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker run -d -p 10000:80 -v budibase_data:/data budibase/budibase:latest",
    englishSetupSteps: [
      "Run the single-container Budibase image on port 10000.",
      "Connect Postgres, MongoDB, REST APIs, or Google Sheets.",
      "Auto-generate CRUD screens with role-based permissions.",
    ],
    dockerServiceName: "budibase",
    dockerPort: 10000,
    dockerServiceSnippet: `  budibase:
    image: budibase/budibase:latest
    container_name: zb-budibase
    restart: unless-stopped
    ports:
      - "10000:80"
    volumes:
      - budibase_data:/data`,
  },
  {
    slug: "cal-com",
    name: "Cal.com",
    tagline: "Open-source scheduling infrastructure replacing Calendly.",
    category: "Productivity",
    replacesSlugs: ["calendly"],
    replacesDisplay: "Calendly",
    estimatedSavingsInr: 850,
    githubUrl: "https://github.com/calcom/cal.com",
    websiteUrl: "https://cal.com",
    githubStars: 36100,
    openIssues: 680,
    lastCommitAt: "2026-12-21T02:00:00Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free to self-host; commercial white-label licenses available separately.",
    isChinaOss: false,
    originRegion: "Global OSS",
    minRamGb: 8,
    storageGb: 3.0,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK",
    testedHardware: ["MacBook Air M1 / 8GB", "Free hosted plan for individuals"],
    selfHostCostNote: "₹0 personal hosted plan or Docker self-host",
    installCommand: "git clone https://github.com/calcom/cal.com.git && cd cal.com && yarn && yarn dev",
    englishSetupSteps: [
      "Clone and configure DATABASE_URL + NEXTAUTH_SECRET.",
      "Sync Google Calendar / CalDAV and set your IST availability.",
      "Embed your booking link directly inside your portfolio.",
    ],
  },
  {
    slug: "penpot",
    name: "Penpot",
    tagline: "Web-based Figma alternative built natively on open SVG & CSS Flex/Grid.",
    category: "Design & 3D",
    replacesSlugs: ["figma-pro", "canva-pro", "sketch", "framer"],
    replacesDisplay: "Figma Pro",
    estimatedSavingsInr: 1250,
    githubUrl: "https://github.com/penpot/penpot",
    websiteUrl: "https://penpot.app",
    githubStars: 38200,
    openIssues: 640,
    lastCommitAt: "2026-12-20T13:10:00Z",
    licenseType: "MPL-2.0",
    licenseTier: "copyleft",
    licenseNote: "MPL-2.0 weak copyleft — free for commercial design work & self-hosting.",
    isChinaOss: false,
    originRegion: "Global OSS · Madrid",
    minRamGb: 8,
    storageGb: 2.5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Browser)",
    testedHardware: ["MacBook Air M1 / 8GB", "Free cloud account"],
    selfHostCostNote: "₹0 cloud or Docker self-host",
    installCommand: "curl -o docker-compose.yaml https://raw.githubusercontent.com/penpot/penpot/main/docker/images/docker-compose.yaml && docker compose up -d",
    englishSetupSteps: [
      "Use free design.penpot.app immediately or spin up Docker Compose.",
      "Build reusable design tokens synced directly to CSS variables.",
      "Inspect real Flexbox/Grid code in Dev Mode — zero Figma seat paywall.",
    ],
  },
  {
    slug: "uptime-kuma",
    name: "Uptime Kuma",
    tagline: "Self-hosted status pages & HTTP/TCP/SSL alerts with Telegram & Discord.",
    category: "Monitoring",
    replacesSlugs: ["sentry"],
    replacesDisplay: "BetterStack / Pingdom",
    estimatedSavingsInr: 1200,
    githubUrl: "https://github.com/louislam/uptime-kuma",
    websiteUrl: "https://uptime.kuma.pet",
    githubStars: 69400,
    openIssues: 310,
    lastCommitAt: "2026-12-19T08:00:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT license. Tiny footprint and gorgeous public status pages.",
    isChinaOss: false,
    originRegion: "Global OSS · Hong Kong",
    minRamGb: 4,
    storageGb: 0.3,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB VPS OK",
    testedHardware: ["Raspberry Pi / 1GB VPS", "MacBook Air M1 / 8GB"],
    selfHostCostNote: "₹0 — runs happily on 256MB RAM",
    installCommand: "docker run -d --restart=always -p 3003:3001 -v uptime_kuma_data:/app/data louislam/uptime-kuma:1",
    englishSetupSteps: [
      "Launch the container on port 3003.",
      "Add HTTP/SSL expiry checks for all your student side projects.",
      "Wire free Discord or Telegram webhook alerts in 30 seconds.",
    ],
    dockerServiceName: "uptime-kuma",
    dockerPort: 3003,
    dockerServiceSnippet: `  uptime-kuma:
    image: louislam/uptime-kuma:1
    container_name: zb-uptime-kuma
    restart: unless-stopped
    ports:
      - "3003:3001"
    volumes:
      - uptime_kuma_data:/app/data`,
  },
  {
    slug: "listmonk",
    name: "Listmonk",
    tagline: "Single-binary newsletter & mailing list engine built in India (Zerodha).",
    category: "Email & Comms",
    replacesSlugs: ["zapier", "mailchimp"],
    replacesDisplay: "Mailchimp / ConvertKit",
    estimatedSavingsInr: 1800,
    githubUrl: "https://github.com/knadh/listmonk",
    websiteUrl: "https://listmonk.app",
    githubStars: 16900,
    openIssues: 120,
    lastCommitAt: "2026-12-17T06:00:00Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free forever to send millions of emails via cheap SMTP (SES/Brevo).",
    isChinaOss: false,
    originRegion: "Global OSS · India (Bengaluru)",
    minRamGb: 4,
    storageGb: 0.2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB VPS OK",
    testedHardware: ["1GB VPS", "MacBook Air M1 / 8GB"],
    selfHostCostNote: "₹0 software + ₹8/10k emails via AWS SES",
    installCommand: "docker run -p 9000:9000 listmonk/listmonk:latest",
    englishSetupSteps: [
      "Boot Listmonk connected to Postgres.",
      "Configure Amazon SES or Brevo SMTP relay.",
      "Import subscribers and blast crisp HTML newsletters with analytics.",
    ],
    dockerServiceName: "listmonk",
    dockerPort: 9000,
    dockerServiceSnippet: `  listmonk:
    image: listmonk/listmonk:latest
    container_name: zb-listmonk
    restart: unless-stopped
    ports:
      - "9000:9000"
    environment:
      - LISTMONK_db__host=ossvault-postgres
      - LISTMONK_db__user=\${POSTGRES_USER:-ossvault}
      - LISTMONK_db__password=\${POSTGRES_PASSWORD:-change-me-in-env}
      - LISTMONK_db__database=\${POSTGRES_DB:-ossvault}`,
  },
  {
    slug: "infisical",
    name: "Infisical",
    tagline: "End-to-end encrypted secrets & .env sync manager for student teams.",
    category: "Security & VPN",
    replacesSlugs: ["firebase-auth0"],
    replacesDisplay: "Doppler / Secrets Manager",
    estimatedSavingsInr: 1000,
    githubUrl: "https://github.com/Infisical/infisical",
    websiteUrl: "https://infisical.com",
    githubStars: 18400,
    openIssues: 210,
    lastCommitAt: "2026-12-20T18:10:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "MIT license for core secret management platform.",
    isChinaOss: false,
    originRegion: "Global OSS · San Francisco",
    minRamGb: 4,
    storageGb: 0.9,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK",
    testedHardware: ["MacBook Air M1 / 8GB", "Free tier / Self-host"],
    selfHostCostNote: "₹0 free tier (5 devs) or Docker self-host",
    installCommand: "brew install infisical/get-cli/infisical && infisical init",
    englishSetupSteps: [
      "Install the Infisical CLI to stop pasting .env files on WhatsApp/Discord.",
      "Inject secrets straight into Next.js via `infisical run -- npm run dev`.",
      "Rotate leaked hackathon API keys across the whole team in 1 click.",
    ],
  },
  {
    slug: "meilisearch",
    name: "Meilisearch",
    tagline: "Sub-50ms typo-tolerant search engine written in Rust.",
    category: "Database",
    replacesSlugs: ["firebase-auth0", "algolia"],
    replacesDisplay: "Algolia",
    estimatedSavingsInr: 1800,
    githubUrl: "https://github.com/meilisearch/meilisearch",
    websiteUrl: "https://www.meilisearch.com",
    githubStars: 51300,
    openIssues: 240,
    lastCommitAt: "2026-12-20T11:15:00Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "Pure MIT license. Drop-in instant search for docs & e-commerce.",
    isChinaOss: false,
    originRegion: "Global OSS · Paris",
    minRamGb: 4,
    storageGb: 0.5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK",
    testedHardware: ["MacBook Air M1 / 8GB", "2GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker run -d -p 7700:7700 -e MEILI_MASTER_KEY=ossvault-dev getmeili/meilisearch:v1.12",
    englishSetupSteps: [
      "Run Meilisearch with a master key.",
      "POST your JSON array to /indexes/items/documents.",
      "Query with typo tolerance & facets in <50ms.",
    ],
    dockerServiceName: "meilisearch",
    dockerPort: 7700,
    dockerServiceSnippet: `  meilisearch:
    image: getmeili/meilisearch:v1.12
    container_name: zb-meilisearch
    restart: unless-stopped
    ports:
      - "7700:7700"
    environment:
      - MEILI_MASTER_KEY=\${MEILI_MASTER_KEY:-replace-with-master-key}
    volumes:
      - meili_data:/meili_data`,
    dockerEnvExample: `MEILI_MASTER_KEY=replace-with-16-char-key`,
  },
  {
    slug: "vaultwarden",
    name: "Vaultwarden",
    tagline: "Rust Bitwarden-compatible password vault using just ~15MB RAM.",
    category: "Security & VPN",
    replacesSlugs: ["firebase-auth0", "one-password"],
    replacesDisplay: "1Password Teams",
    estimatedSavingsInr: 1200,
    githubUrl: "https://github.com/dani-garcia/vaultwarden",
    websiteUrl: "https://github.com/dani-garcia/vaultwarden",
    githubStars: 44600,
    openIssues: 120,
    lastCommitAt: "2026-12-18T09:00:00Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free forever to share credentials & 2FA TOTPs across your student team.",
    isChinaOss: false,
    originRegion: "Global OSS · Spain",
    minRamGb: 4,
    storageGb: 0.1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (15MB RAM!)",
    testedHardware: ["Raspberry Pi Zero / 1GB VPS", "MacBook Air M1 / 8GB"],
    selfHostCostNote: "₹0 software · works with official Bitwarden apps",
    installCommand: "docker run -d --name vaultwarden -v vw_data:/data -p 8082:80 vaultwarden/server:latest",
    englishSetupSteps: [
      "Boot Vaultwarden behind HTTPS (Cloudflare Tunnel or Caddy).",
      "Install official Bitwarden browser extension & mobile app.",
      "Set server URL to your self-hosted domain and invite teammates.",
    ],
    dockerServiceName: "vaultwarden",
    dockerPort: 8082,
    dockerServiceSnippet: `  vaultwarden:
    image: vaultwarden/server:latest
    container_name: zb-vaultwarden
    restart: unless-stopped
    ports:
      - "8082:80"
    environment:
      - SIGNUPS_ALLOWED=true
    volumes:
      - vw_data:/data`,
  },
];
