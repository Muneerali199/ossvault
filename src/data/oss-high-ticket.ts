import type { OssTool } from "@/types/tool";

/**
 * High-Ticket OSS Expansion Pack
 * Self-hosted swaps for expensive per-seat / usage-priced SaaS.
 */
export const HIGH_TICKET_OSS_TOOLS: OssTool[] = [
  {
    slug: "apache-superset",
    name: "Apache Superset",
    tagline: "Enterprise BI dashboards, SQL Lab and 80+ database connectors — self-hosted Looker / Tableau alternative.",
    category: "Analytics",
    replacesSlugs: ["looker", "tableau-ai", "power-bi"],
    replacesDisplay: "Looker / Tableau / Power BI",
    estimatedSavingsInr: 12600,
    githubUrl: "https://github.com/apache/superset",
    websiteUrl: "https://superset.apache.org",
    githubStars: 76123,
    openIssues: 499,
    lastCommitAt: "2026-12-25T14:16:25Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. Self-host unlimited dashboards and users with no per-seat pricing.",
    isChinaOss: false,
    originRegion: "Global OSS · Apache Software Foundation",
    minRamGb: 8,
    storageGb: 5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Docker; 16GB for large dashboards)",
    testedHardware: ["MacBook Air M1 / 16GB", "Ubuntu 8GB Docker"],
    selfHostCostNote: "₹0 self-hosted (Docker + your own database)",
    installCommand: "docker run -d -p 8088:8088 --name superset apache/superset:latest",
    englishSetupSteps: [
      "Start the container, then run `docker exec -it zb-superset superset db upgrade` and `docker exec -it zb-superset superset fab create-admin`.",
      "Run `docker exec -it zb-superset superset init` to load roles and permissions.",
      "Open http://localhost:8088, connect Postgres/MySQL/ClickHouse and build SQL Lab charts and dashboards.",
    ],
    dockerServiceName: "superset",
    dockerPort: 8088,
    dockerServiceSnippet: `  superset:
    image: apache/superset:latest
    container_name: zb-superset
    restart: unless-stopped
    ports:
      - "8088:8088"
    environment:
      - SUPERSET_SECRET_KEY=\${SUPERSET_SECRET_KEY:-change-me-superset-secret}
    volumes:
      - superset_home:/app/superset_home`,
    dockerEnvExample: "SUPERSET_SECRET_KEY=replace-with-long-random-string",
  },
  {
    slug: "typesense",
    name: "Typesense",
    tagline: "Typo-tolerant instant search API — fast Algolia alternative with facets, geo search and vectors.",
    category: "Database",
    replacesSlugs: ["algolia", "pinecone"],
    replacesDisplay: "Algolia / Pinecone Search",
    estimatedSavingsInr: 9240,
    githubUrl: "https://github.com/typesense/typesense",
    websiteUrl: "https://typesense.org",
    githubStars: 27294,
    openIssues: 945,
    lastCommitAt: "2026-12-14T14:01:39Z",
    licenseType: "GPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "GPL-3.0 — free to self-host; copyleft obligations apply if you modify and distribute it as a search service.",
    isChinaOss: false,
    originRegion: "Global OSS · San Francisco",
    minRamGb: 4,
    storageGb: 2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (Docker; 8GB for larger indexes)",
    testedHardware: ["MacBook Air M1 / 8GB", "2GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker run -d -p 8108:8108 -v typesense_data:/data typesense/typesense:30.2 --data-dir /data --api-key=ossvault-dev-key --enable-cors",
    englishSetupSteps: [
      "Start Typesense with a strong API key (use a 16+ character random value in production).",
      "Create a collection via the API or dashboard and import JSON documents.",
      "Search with typo tolerance, filters/facets and geo; use the instant-search client in your app.",
    ],
    dockerServiceName: "typesense",
    dockerPort: 8108,
    dockerServiceSnippet: `  typesense:
    image: typesense/typesense:30.2
    container_name: zb-typesense
    restart: unless-stopped
    ports:
      - "8108:8108"
    command:
      - "--data-dir"
      - "/data"
      - "--api-key=\${TYPESENSE_API_KEY:-change-me-typesense-key}"
      - "--enable-cors"
    volumes:
      - typesense_data:/data`,
    dockerEnvExample: "TYPESENSE_API_KEY=replace-with-long-random-key",
  },
  {
    slug: "starrocks",
    name: "StarRocks",
    tagline: "Sub-second MPP analytics engine for lakehouse and real-time SQL — self-hosted Snowflake / BigQuery swap.",
    category: "Database",
    replacesSlugs: ["snowflake-bigquery"],
    replacesDisplay: "Snowflake / BigQuery",
    estimatedSavingsInr: 12600,
    githubUrl: "https://github.com/StarRocks/starrocks",
    websiteUrl: "https://www.starrocks.io",
    githubStars: 12377,
    openIssues: 2079,
    lastCommitAt: "2026-12-25T14:47:16Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive, Linux Foundation project. Use the all-in-one image for local development.",
    isChinaOss: false,
    originRegion: "Global OSS · Linux Foundation",
    minRamGb: 8,
    storageGb: 10,
    gpuRequired: false,
    macSiliconNative: false,
    hardwareLabel: "8GB+ OK (Linux/amd64 Docker; 16GB recommended)",
    testedHardware: ["Ubuntu 8GB Docker", "Linux server 16GB"],
    selfHostCostNote: "₹0 self-hosted (all-in-one for dev; a cluster for production)",
    installCommand: "docker run -d --name starrocks -p 9030:9030 -p 8030:8030 -p 8040:8040 starrocks/allin1-ubuntu:latest",
    englishSetupSteps: [
      "Start the all-in-one container on a Linux/amd64 host or Docker with at least 8GB free RAM.",
      "Connect with `mysql -h 127.0.0.1 -P 9030 -u root` or open the FE UI at http://localhost:8030.",
      "Load CSV/Parquet or connect a lakehouse catalog, run real-time SQL and plug Superset or Metabase in on top.",
    ],
    dockerServiceName: "starrocks",
    dockerPort: 8030,
    dockerServiceSnippet: `  starrocks:
    image: starrocks/allin1-ubuntu:latest
    container_name: zb-starrocks
    restart: unless-stopped
    ports:
      - "9030:9030"
      - "8030:8030"
      - "8040:8040"`,
  },
  {
    slug: "dependency-track",
    name: "OWASP Dependency-Track",
    tagline: "Software supply-chain security platform — SBOM analysis, continuous vulnerability alerts and policy gates.",
    category: "Security & VPN",
    replacesSlugs: ["snyk"],
    replacesDisplay: "Snyk / Sonatype Lifecycle",
    estimatedSavingsInr: 8400,
    githubUrl: "https://github.com/DependencyTrack/dependency-track",
    websiteUrl: "https://dependencytrack.org",
    githubStars: 4667,
    openIssues: 949,
    lastCommitAt: "2026-12-23T08:06:50Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. Continuously tracks SBOM components against NVD/OSV and other vulnerability feeds.",
    isChinaOss: false,
    originRegion: "Global OSS · OWASP",
    minRamGb: 8,
    storageGb: 8,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Docker; allocate 8GB RAM to the container)",
    testedHardware: ["MacBook Air M1 / 16GB", "Ubuntu 8GB Docker"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker run -d -m 8192m -p 8080:8080 --name dependency-track -v dependency-track:/data dependencytrack/bundled:latest",
    englishSetupSteps: [
      "Run the bundled container with at least 8GB RAM allocated (`-m 8192m`).",
      "Open http://localhost:8080 and complete the first-run admin setup; change the default credentials immediately.",
      "Create a project and API key, upload a CycloneDX SBOM and connect CI to fail builds on policy violations.",
    ],
    dockerServiceName: "dependency-track",
    dockerPort: 8080,
    dockerServiceSnippet: `  dependency-track:
    image: dependencytrack/bundled:latest
    container_name: zb-dependency-track
    restart: unless-stopped
    ports:
      - "8080:8080"
    volumes:
      - dependency_track_data:/data`,
  },
  {
    slug: "keep",
    name: "Keep",
    tagline: "Open-source AIOps and alert management — dedupe, correlate and route alerts with runbooks instead of per-seat PagerDuty.",
    category: "Monitoring",
    replacesSlugs: ["pagerduty"],
    replacesDisplay: "PagerDuty / Opsgenie",
    estimatedSavingsInr: 8820,
    githubUrl: "https://github.com/keephq/keep",
    websiteUrl: "https://keephq.dev",
    githubStars: 12653,
    openIssues: 742,
    lastCommitAt: "2026-12-25T11:09:06Z",
    licenseType: "MIT (core) + ee/ license",
    licenseTier: "source-available",
    licenseNote: "Core is MIT; files under ee/ use a separate license. Self-host free, with some enterprise features licensed.",
    isChinaOss: false,
    originRegion: "Global OSS · Israel / Remote",
    minRamGb: 8,
    storageGb: 5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Docker Compose stack)",
    testedHardware: ["MacBook Air M1 / 16GB", "Ubuntu 8GB Docker"],
    selfHostCostNote: "₹0 self-hosted (core)",
    installCommand: "git clone https://github.com/keephq/keep.git && cd keep && docker compose up -d",
    englishSetupSteps: [
      "Clone the repo and start the Docker Compose stack (frontend on :3000, API on :8080).",
      "Open http://localhost:3000 and connect your monitoring sources — Prometheus, Grafana, Datadog, Sentry, webhooks and more.",
      "Add alert routing, deduplication, enrichment and runbooks; wire Slack/Teams notifications and escalation policies.",
    ],
  },
  {
    slug: "airbyte",
    name: "Airbyte",
    tagline: "700+ open-source ELT connectors for APIs, databases and warehouses — self-hosted Fivetran alternative.",
    category: "Automation",
    replacesSlugs: ["fivetran"],
    replacesDisplay: "Fivetran / Stitch",
    estimatedSavingsInr: 12600,
    githubUrl: "https://github.com/airbytehq/airbyte",
    websiteUrl: "https://airbyte.com",
    githubStars: 22565,
    openIssues: 2870,
    lastCommitAt: "2026-12-24T18:24:53Z",
    licenseType: "Elastic License 2.0 (ELv2)",
    licenseTier: "source-available",
    licenseNote: "ELv2 — free to self-host and modify; you may not resell it as a managed ELT service. Individual connectors carry their own licenses.",
    isChinaOss: false,
    originRegion: "Global OSS · San Francisco",
    minRamGb: 8,
    storageGb: 15,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB+ OK (Docker; 4 CPUs recommended)",
    testedHardware: ["MacBook Pro M2 / 16GB", "Ubuntu 8GB Docker"],
    selfHostCostNote: "₹0 self-hosted Core + your compute and destination storage",
    installCommand: "curl -LsfS https://get.airbyte.com | bash - && abctl local install",
    englishSetupSteps: [
      "Install the abctl CLI (needs Docker Desktop and 8GB+ RAM) and run `abctl local install`.",
      "Open http://localhost:8000 and get the generated login with `abctl local credentials`.",
      "Add a source and destination, create a connection with a sync schedule, and use Connector Builder for custom APIs.",
    ],
  },
  {
    slug: "librecad",
    name: "LibreCAD",
    tagline: "Cross-platform 2D CAD for DXF/DWG drafting — free desktop alternative to AutoCAD for 2D drawings.",
    category: "Design & 3D",
    replacesSlugs: ["autocad"],
    replacesDisplay: "Autodesk AutoCAD",
    estimatedSavingsInr: 19740,
    githubUrl: "https://github.com/LibreCAD/LibreCAD",
    websiteUrl: "https://librecad.org",
    githubStars: 6752,
    openIssues: 502,
    lastCommitAt: "2026-12-22T02:05:10Z",
    licenseType: "GPL-2.0",
    licenseTier: "copyleft",
    licenseNote: "GPL-2.0 — free desktop app. Reads and writes DXF/DWG and exports PDF/SVG; use FreeCAD when you need 3D.",
    isChinaOss: false,
    originRegion: "Global OSS · Community",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (native desktop app)",
    testedHardware: ["MacBook Air M1 / 8GB", "Windows i5 / 8GB"],
    selfHostCostNote: "₹0 — runs on your own desktop",
    installCommand: "brew install --cask librecad",
    englishSetupSteps: [
      "Install with Homebrew (`brew install --cask librecad`) or download the Windows/Linux installer from librecad.org.",
      "Create a drawing, set units and grid, and draft 2D geometry with snaps, layers and dimensions.",
      "Import/export DXF or DWG and export PDF/SVG for fabrication or review; switch to FreeCAD for 3D solids.",
    ],
  },
  {
    slug: "keila",
    name: "Keila",
    tagline: "Self-hosted newsletter and campaign tool with visual editor, segments, forms and automations — an AGPL Klaviyo swap.",
    category: "Email & Comms",
    replacesSlugs: ["klaviyo", "mailchimp"],
    replacesDisplay: "Klaviyo / Mailchimp",
    estimatedSavingsInr: 12600,
    githubUrl: "https://github.com/pentacent/keila",
    websiteUrl: "https://keila.io",
    githubStars: 2282,
    openIssues: 99,
    lastCommitAt: "2026-12-18T13:53:24Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free to self-host; network copyleft applies if you modify and offer it as a service. Bring SMTP, SES, Mailgun, Postmark or SendGrid.",
    isChinaOss: false,
    originRegion: "Global OSS · Germany",
    minRamGb: 4,
    storageGb: 2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (Docker + Postgres 14+)",
    testedHardware: ["MacBook Air M1 / 8GB", "2GB VPS"],
    selfHostCostNote: "₹0 software + SMTP/SES sending costs",
    installCommand: "docker run -d -p 4000:4000 --name keila -e SECRET_KEY_BASE=change-me -e DB_URL=postgres://postgres:postgres@host.docker.internal:5432/postgres -e URL_HOST=localhost:4000 pentacent/keila:latest",
    englishSetupSteps: [
      "Use the Docker Compose snippet below for a bundled Postgres 14+, or point DB_URL at an existing PostgreSQL server.",
      "Set KEILA_SECRET_KEY_BASE to a long random value and URL_HOST to your public domain (localhost is fine for testing).",
      "Open http://localhost:4000, create an account, configure SMTP/SES and send a test campaign.",
    ],
    dockerServiceName: "keila",
    dockerPort: 4000,
    dockerServiceSnippet: `  keila:
    image: pentacent/keila:latest
    container_name: zb-keila
    restart: unless-stopped
    ports:
      - "4000:4000"
    environment:
      - SECRET_KEY_BASE=\${KEILA_SECRET_KEY_BASE:-change-me-in-env}
      - DB_URL=postgres://postgres:postgres@keila-db/postgres
      - URL_HOST=\${KEILA_URL_HOST:-localhost:4000}
    depends_on:
      - keila-db
  keila-db:
    image: postgres:16-alpine
    container_name: zb-keila-db
    restart: unless-stopped
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
      - POSTGRES_DB=postgres
    volumes:
      - keila_pg_data:/var/lib/postgresql/data`,
    dockerEnvExample: "KEILA_SECRET_KEY_BASE=replace-with-long-random-string",
  },
];
