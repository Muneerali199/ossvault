import type { OssTool } from "@/types/tool";

/**
 * Foundational OSS Gap Fill
 * Best-in-class databases, infrastructure, testing, chat and media tools that anchor every self-hosted stack.
 */
export const FOUNDATIONS_OSS_TOOLS: OssTool[] = [
  {
    slug: "sqlite",
    name: "SQLite",
    tagline: "The world's most deployed embedded SQL database — one file, zero configuration, ACID transactions and no server to babysit.",
    category: "Database",
    replacesSlugs: [],
    replacesDisplay: "Managed SQLite / local embedded database",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/sqlite/sqlite",
    websiteUrl: "https://sqlite.org",
    githubStars: 11455,
    openIssues: 26,
    lastCommitAt: "2026-12-25T12:18:21Z",
    licenseType: "Public Domain",
    licenseTier: "true-oss",
    licenseNote: "Public Domain — no license restrictions, attribution requirements or copyleft obligations. Ideal for local apps, prototypes and edge deployments.",
    isChinaOss: false,
    originRegion: "Global OSS · SQLite Consortium / D. Richard Hipp",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (in-process library)",
    testedHardware: ["MacBook Air M1 / 8GB", "Raspberry Pi / 1GB"],
    selfHostCostNote: "₹0 — embedded in your app, no database server bill",
    installCommand: "brew install sqlite",
    englishSetupSteps: [
      "Install the `sqlite3` CLI with Homebrew, or on Debian/Ubuntu run `sudo apt install sqlite3`; it is already bundled in Python, Android and most browsers.",
      "Create or open a database with `sqlite3 app.db`, then run SQL directly: `CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT);`.",
      "Enable WAL mode for better concurrency with `PRAGMA journal_mode=WAL;`, use `.backup` for safe copies, and keep long-running web workloads on Postgres or MySQL instead.",
    ],
  },
  {
    slug: "redis",
    name: "Redis",
    tagline: "The original in-memory data store — sub-millisecond caching, queues, pub/sub, sessions and rate limiting with a huge client ecosystem.",
    category: "Database",
    replacesSlugs: ["redis-cloud"],
    replacesDisplay: "Redis Cloud / managed Redis",
    estimatedSavingsInr: 420,
    githubUrl: "https://github.com/redis/redis",
    websiteUrl: "https://redis.io",
    githubStars: 78056,
    openIssues: 3232,
    lastCommitAt: "2026-12-25T07:04:32Z",
    licenseType: "AGPL-3.0 / RSALv2 / SSPLv1 (tri-licensed)",
    licenseTier: "copyleft",
    licenseNote: "Redis 8 is tri-licensed: choose AGPLv3 (OSI copyleft), RSALv2 or SSPLv1 (source-available). Redis 7.2 and earlier remain BSD-3-Clause; Valkey is the BSD fork.",
    isChinaOss: false,
    originRegion: "Global OSS · Redis Ltd.",
    minRamGb: 4,
    storageGb: 0.5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (tiny RAM footprint)",
    testedHardware: ["MacBook Air M1 / 8GB", "₹350/mo VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "brew install redis",
    englishSetupSteps: [
      "Install with `brew install redis` (or run the Docker snippet below), then verify the server with `redis-cli ping` — it should reply `PONG`.",
      "Use it for caching, sessions, rate limits, queues and pub/sub; set a sane `maxmemory` and eviction policy in `redis.conf` for cache-only workloads.",
      "Turn on persistence with `appendonly yes` for data you cannot lose, and never expose port 6379 to the public internet without a password or private network.",
    ],
    dockerServiceName: "redis",
    dockerPort: 6379,
    dockerServiceSnippet: `  redis:
    image: redis:8-alpine
    container_name: zb-redis
    restart: unless-stopped
    command: ["redis-server", "--appendonly", "yes"]
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data`,
  },
  {
    slug: "mongodb",
    name: "MongoDB",
    tagline: "Document database with a flexible JSON-like model, aggregation pipelines, indexes and a mature driver ecosystem for app backends.",
    category: "Database",
    replacesSlugs: [],
    replacesDisplay: "MongoDB Atlas / managed document database",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/mongodb/mongo",
    websiteUrl: "https://www.mongodb.com",
    githubStars: 28853,
    openIssues: 61,
    lastCommitAt: "2026-12-24T18:21:33Z",
    licenseType: "SSPL-1.0",
    licenseTier: "source-available",
    licenseNote: "SSPL-1.0 — free to self-host, but offering MongoDB as a managed service requires releasing your service stack under SSPL. Drivers and tools have separate Apache licenses.",
    isChinaOss: false,
    originRegion: "Global OSS · MongoDB, Inc.",
    minRamGb: 8,
    storageGb: 10,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Docker or native)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 8GB VPS"],
    selfHostCostNote: "₹0 self-hosted (your disk and backups are the only cost)",
    installCommand: "brew tap mongodb/brew && brew install mongodb-community",
    englishSetupSteps: [
      "Install locally with `brew tap mongodb/brew && brew install mongodb-community`, or start the Docker Compose snippet with a strong root password in `.env`.",
      "Connect with `mongosh \"mongodb://ossvault:change-me@localhost:27017\"`, create a dedicated database and app user, and avoid running the app as root.",
      "Design indexes around real queries (`db.collection.createIndex(...)`), use `mongodump` for backups and enable authentication before exposing MongoDB beyond localhost.",
    ],
    dockerServiceName: "mongodb",
    dockerPort: 27017,
    dockerServiceSnippet: `  mongodb:
    image: mongo:8
    container_name: zb-mongodb
    restart: unless-stopped
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=\${MONGO_INITDB_ROOT_USERNAME:-ossvault}
      - MONGO_INITDB_ROOT_PASSWORD=\${MONGO_INITDB_ROOT_PASSWORD:-change-me}
    volumes:
      - mongodb_data:/data/db`,
    dockerEnvExample: "MONGO_INITDB_ROOT_USERNAME=ossvault\nMONGO_INITDB_ROOT_PASSWORD=replace-with-strong-password",
  },
  {
    slug: "mysql",
    name: "MySQL",
    tagline: "The long-running relational database behind countless production apps — InnoDB transactions, replication and universal SQL tooling.",
    category: "Database",
    replacesSlugs: [],
    replacesDisplay: "Managed MySQL (RDS / PlanetScale)",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/mysql/mysql-server",
    websiteUrl: "https://www.mysql.com",
    githubStars: 12558,
    openIssues: 169,
    lastCommitAt: "2026-12-21T09:52:10Z",
    licenseType: "GPL-2.0 (with Universal FOSS Exception)",
    licenseTier: "copyleft",
    licenseNote: "GPL-2.0 with Oracle's Universal FOSS Exception — free to self-host and use in open-source apps; distributing modified server code triggers copyleft obligations.",
    isChinaOss: false,
    originRegion: "Global OSS · Oracle Corporation",
    minRamGb: 4,
    storageGb: 5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (Docker or native)",
    testedHardware: ["MacBook Air M1 / 8GB", "2GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "brew install mysql",
    englishSetupSteps: [
      "Install with `brew install mysql`, or run the Docker Compose snippet with strong passwords in `.env`; use the LTS `mysql:8.4` image for production self-hosting.",
      "Connect with `mysql -h 127.0.0.1 -u root -p`, create a least-privilege app user and grant only the database it needs.",
      "Keep InnoDB tables, schedule logical `mysqldump` or physical backups, and test restores before relying on them.",
    ],
    dockerServiceName: "mysql",
    dockerPort: 3306,
    dockerServiceSnippet: `  mysql:
    image: mysql:8.4
    container_name: zb-mysql
    restart: unless-stopped
    ports:
      - "3306:3306"
    environment:
      - MYSQL_ROOT_PASSWORD=\${MYSQL_ROOT_PASSWORD:-change-me}
      - MYSQL_DATABASE=\${MYSQL_DATABASE:-app}
    volumes:
      - mysql_data:/var/lib/mysql`,
    dockerEnvExample: "MYSQL_ROOT_PASSWORD=replace-with-strong-password\nMYSQL_DATABASE=app",
  },
  {
    slug: "etcd",
    name: "etcd",
    tagline: "Distributed, strongly consistent key-value store — the control-plane backbone for Kubernetes, service discovery and leader election.",
    category: "Cloud",
    replacesSlugs: [],
    replacesDisplay: "Managed etcd / Consul control plane",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/etcd-io/etcd",
    websiteUrl: "https://etcd.io",
    githubStars: 52857,
    openIssues: 647,
    lastCommitAt: "2026-12-22T17:14:56Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. Backed by the CNCF and battle-tested as the data store behind every Kubernetes cluster.",
    isChinaOss: false,
    originRegion: "Global OSS · CNCF",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (single node; 3 nodes for quorum)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 4GB VM"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "brew install etcd",
    englishSetupSteps: [
      "Install with `brew install etcd` or start the single-node Docker Compose snippet below; verify with `etcdctl --endpoints=http://localhost:2379 endpoint health`.",
      "Store and read keys with `etcdctl put /config/app '{\"debug\":false}'` and `etcdctl get /config/app`.",
      "For production run 3 or 5 nodes, enable TLS and client auth, and take regular snapshots with `etcdctl snapshot save`; never expose ports 2379/2380 publicly.",
    ],
    dockerServiceName: "etcd",
    dockerPort: 2379,
    dockerServiceSnippet: `  etcd:
    image: quay.io/coreos/etcd:v3.6.1
    container_name: zb-etcd
    restart: unless-stopped
    command:
      - /usr/local/bin/etcd
      - --name=zb-etcd
      - --data-dir=/etcd-data
      - --listen-client-urls=http://0.0.0.0:2379
      - --advertise-client-urls=http://localhost:2379
      - --listen-peer-urls=http://0.0.0.0:2380
      - --initial-advertise-peer-urls=http://localhost:2380
      - --initial-cluster=zb-etcd=http://localhost:2380
    ports:
      - "2379:2379"
      - "2380:2380"
    volumes:
      - etcd_data:/etcd-data`,
  },
  {
    slug: "haproxy",
    name: "HAProxy",
    tagline: "High-performance TCP/HTTP load balancer and reverse proxy — health checks, TLS termination and huge connection counts on tiny hardware.",
    category: "Cloud",
    replacesSlugs: [],
    replacesDisplay: "AWS ALB / Cloudflare Load Balancer / NGINX Plus",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/haproxy/haproxy",
    websiteUrl: "https://www.haproxy.org",
    githubStars: 7086,
    openIssues: 419,
    lastCommitAt: "2026-12-23T16:28:58Z",
    licenseType: "GPL-2.0 (core) + LGPL-2.1 (headers)",
    licenseTier: "copyleft",
    licenseNote: "GPL-2.0 for the HAProxy core and LGPL-2.1 for included headers/external module support — free to self-host; distributing modified binaries carries GPL obligations.",
    isChinaOss: false,
    originRegion: "Global OSS · HAProxy Technologies",
    minRamGb: 4,
    storageGb: 0.5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (runs on very small VPS instances)",
    testedHardware: ["MacBook Air M1 / 8GB", "1GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "brew install haproxy",
    englishSetupSteps: [
      "Install with `brew install haproxy` or start the Docker Compose snippet after creating a local `haproxy.cfg` with a frontend on port 80 and a backend pointing at your app.",
      "A minimal HTTP config defines `global`, `defaults`, then `frontend http_in` with `bind *:80` and `default_backend web`, and `backend web` with `server web1 <your-upstream-host>:3000 check`.",
      "Start HAProxy, open http://localhost to confirm traffic reaches your app, and see stats on port 8404; add `ssl crt` and `redirect scheme https` once TLS certificates are ready.",
    ],
    dockerServiceName: "haproxy",
    dockerPort: 80,
    dockerServiceSnippet: `  haproxy:
    image: haproxy:3.2-alpine
    container_name: zb-haproxy
    restart: unless-stopped
    ports:
      - "80:80"
      - "8404:8404"
    volumes:
      - ./haproxy.cfg:/usr/local/etc/haproxy/haproxy.cfg:ro`,
  },
  {
    slug: "jaeger",
    name: "Jaeger",
    tagline: "OpenTelemetry-native distributed tracing — follow requests across microservices, find latency bottlenecks and inspect spans in a clean UI.",
    category: "Monitoring",
    replacesSlugs: ["datadog"],
    replacesDisplay: "Datadog APM / paid distributed tracing SaaS",
    estimatedSavingsInr: 3500,
    githubUrl: "https://github.com/jaegertracing/jaeger",
    websiteUrl: "https://www.jaegertracing.io",
    githubStars: 23586,
    openIssues: 643,
    lastCommitAt: "2026-12-25T00:04:19Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. CNCF graduated project with native OTLP ingestion and no per-host or per-span pricing.",
    isChinaOss: false,
    originRegion: "Global OSS · CNCF / Jaeger community",
    minRamGb: 4,
    storageGb: 2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK for all-in-one demo (8GB+ for production storage)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 4GB VM"],
    selfHostCostNote: "₹0 self-hosted (storage backend is the only cost)",
    installCommand: "docker run --rm --name jaeger -p 16686:16686 -p 4317:4317 -p 4318:4318 jaegertracing/jaeger:latest",
    englishSetupSteps: [
      "Start the Docker Compose snippet, then open the Jaeger UI at http://localhost:16686; the all-in-one container stores traces in memory for quick evaluation.",
      "Point your app's OpenTelemetry SDK at `http://localhost:4318` (HTTP/OTLP) or `localhost:4317` (gRPC), generate some requests and search for the service in the UI.",
      "For production, configure Jaeger v2 with a durable backend such as OpenSearch, Elasticsearch, Cassandra or Kafka; the in-memory store is only for local testing.",
    ],
    dockerServiceName: "jaeger",
    dockerPort: 16686,
    dockerServiceSnippet: `  jaeger:
    image: jaegertracing/jaeger:latest
    container_name: zb-jaeger
    restart: unless-stopped
    ports:
      - "16686:16686"
      - "4317:4317"
      - "4318:4318"`,
  },
  {
    slug: "opentelemetry-collector",
    name: "OpenTelemetry Collector",
    tagline: "Vendor-neutral telemetry pipeline — receive OTLP traces, metrics and logs, then process, batch and export them to any backend.",
    category: "Monitoring",
    replacesSlugs: ["datadog"],
    replacesDisplay: "Datadog Agent / vendor telemetry agents",
    estimatedSavingsInr: 3500,
    githubUrl: "https://github.com/open-telemetry/opentelemetry-collector",
    websiteUrl: "https://opentelemetry.io",
    githubStars: 7924,
    openIssues: 755,
    lastCommitAt: "2026-12-23T23:43:38Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. The core Collector is open; individual vendor exporters and some connectors are distributed separately in the contrib distribution.",
    isChinaOss: false,
    originRegion: "Global OSS · OpenTelemetry / CNCF",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (single small pipeline)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 2GB VM"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker run --rm -p 4317:4317 -p 4318:4318 -v ./otel-config.yaml:/etc/otelcol/config.yaml:ro otel/opentelemetry-collector:latest",
    englishSetupSteps: [
      "Create an `otel-config.yaml` with an `otlp` receiver (grpc + http), a `debug` exporter and a `service.pipelines.traces` pipeline that connects them.",
      "Start the Docker Compose snippet, then send OpenTelemetry data from your app or SDK to `http://localhost:4318` (HTTP) or `localhost:4317` (gRPC) and watch the collector logs.",
      "For production add the `batch` and `memory_limiter` processors and export to your preferred backend (Jaeger, Tempo, Prometheus, ClickHouse or a commercial vendor) through the contrib image.",
    ],
    dockerServiceName: "otel-collector",
    dockerPort: 4317,
    dockerServiceSnippet: `  otel-collector:
    image: otel/opentelemetry-collector:latest
    container_name: zb-otel-collector
    restart: unless-stopped
    ports:
      - "4317:4317"
      - "4318:4318"
    volumes:
      - ./otel-config.yaml:/etc/otelcol/config.yaml:ro`,
  },
  {
    slug: "insomnia",
    name: "Insomnia",
    tagline: "Open-source API client for REST, GraphQL, gRPC and WebSockets — collections, environments, Git sync and code generation without a subscription.",
    category: "DevTools",
    replacesSlugs: ["postman"],
    replacesDisplay: "Postman / paid API client teams",
    estimatedSavingsInr: 1200,
    githubUrl: "https://github.com/Kong/insomnia",
    websiteUrl: "https://insomnia.rest",
    githubStars: 40234,
    openIssues: 949,
    lastCommitAt: "2026-12-25T09:34:11Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. Local collections and environments are free; optional cloud sync and team features are paid and not required for self-use.",
    isChinaOss: false,
    originRegion: "Global OSS · Kong Inc.",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (desktop app)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 4GB desktop"],
    selfHostCostNote: "₹0 for local use",
    installCommand: "brew install --cask insomnia",
    englishSetupSteps: [
      "Install the desktop app with `brew install --cask insomnia` (or download it for Windows/Linux), then create a local workspace without signing in.",
      "Create an HTTP or GraphQL request, save it into a collection and use environments for `base_url` and API tokens instead of hardcoding secrets.",
      "Use the Git Sync or export feature to keep collections in your own repository, and avoid storing production secrets in shared cloud workspaces.",
    ],
  },
  {
    slug: "sonarqube",
    name: "SonarQube Community Build",
    tagline: "Self-hosted code quality and security analysis — static bugs, code smells, coverage and quality gates across 20+ languages.",
    category: "DevTools",
    replacesSlugs: ["snyk"],
    replacesDisplay: "Snyk Team / SonarCloud (code quality & SAST)",
    estimatedSavingsInr: 8400,
    githubUrl: "https://github.com/SonarSource/sonarqube",
    websiteUrl: "https://www.sonarsource.com/products/sonarqube/",
    githubStars: 11288,
    openIssues: 0,
    lastCommitAt: "2026-12-24T20:06:16Z",
    licenseType: "LGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "LGPL-3.0 Community Build — free to self-host and integrate; some language analyzers and enterprise/Data Center features are commercial.",
    isChinaOss: false,
    originRegion: "Global OSS · SonarSource",
    minRamGb: 8,
    storageGb: 5,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Docker; allocate 4GB+ RAM)",
    testedHardware: ["Mac mini M2 / 16GB", "Ubuntu 8GB VPS"],
    selfHostCostNote: "₹0 self-hosted Community Build",
    installCommand: "docker run -d --name sonarqube -p 9000:9000 sonarqube:community",
    englishSetupSteps: [
      "Start the Docker Compose snippet (it uses the embedded H2 database for evaluation only) and open http://localhost:9000; sign in with `admin` / `admin` and change the password immediately.",
      "Create a project and token, then scan your repository with SonarScanner CLI or the `sonarsource/sonar-scanner-cli` Docker image and pass `-Dsonar.host.url=http://localhost:9000`.",
      "For real projects switch to external PostgreSQL via `SONAR_JDBC_URL`, `SONAR_JDBC_USERNAME` and `SONAR_JDBC_PASSWORD`; H2 is not supported for production.",
    ],
    dockerServiceName: "sonarqube",
    dockerPort: 9000,
    dockerServiceSnippet: `  sonarqube:
    image: sonarqube:community
    container_name: zb-sonarqube
    restart: unless-stopped
    read_only: true
    ports:
      - "9000:9000"
    tmpfs:
      - /tmp:size=256M,mode=1777
    volumes:
      - sonarqube_data:/opt/sonarqube/data
      - sonarqube_extensions:/opt/sonarqube/extensions
      - sonarqube_logs:/opt/sonarqube/logs
      - sonarqube_temp:/opt/sonarqube/temp`,
  },
  {
    slug: "docker-engine",
    name: "Docker Engine (Moby)",
    tagline: "The open-source container engine — build images, run Compose stacks and manage containers on any Linux server without Docker Desktop licensing.",
    category: "DevTools",
    replacesSlugs: ["docker-desktop"],
    replacesDisplay: "Docker Desktop (paid large-company license)",
    estimatedSavingsInr: 400,
    githubUrl: "https://github.com/moby/moby",
    websiteUrl: "https://mobyproject.org",
    githubStars: 72494,
    openIssues: 4039,
    lastCommitAt: "2026-12-25T14:23:31Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — the engine, CLI and Compose plugin are free. Docker Desktop is a separate commercial product with paid licensing for larger organizations.",
    isChinaOss: false,
    originRegion: "Global OSS · Moby Project / Docker",
    minRamGb: 4,
    storageGb: 10,
    gpuRequired: false,
    macSiliconNative: false,
    hardwareLabel: "4GB OK on Linux; macOS/Windows need a free Colima or Podman VM",
    testedHardware: ["Ubuntu 24.04 / 4GB", "Debian 12 VPS"],
    selfHostCostNote: "₹0 on Linux; use free Colima or Podman Desktop on macOS",
    installCommand: "curl -fsSL https://get.docker.com | sh",
    englishSetupSteps: [
      "On a Linux host run Docker's official convenience script (or install `docker-ce` from your distro packages), then add your user with `sudo usermod -aG docker $USER` and sign in again.",
      "Verify with `docker run --rm hello-world` and install the Compose plugin (`docker-compose-plugin`) so `docker compose up -d` works with the OssVault exports.",
      "On macOS or Windows use free Colima or Podman Desktop instead of Docker Desktop; never expose `/var/run/docker.sock` or port 2375 to untrusted networks.",
    ],
  },
  {
    slug: "cypress",
    name: "Cypress",
    tagline: "Developer-friendly end-to-end testing — time-travel debugging, automatic waits, network stubbing and a visual runner for web apps.",
    category: "Testing",
    replacesSlugs: ["browserstack"],
    replacesDisplay: "BrowserStack / cloud browser testing",
    estimatedSavingsInr: 3250,
    githubUrl: "https://github.com/cypress-io/cypress",
    websiteUrl: "https://www.cypress.io",
    githubStars: 51109,
    openIssues: 822,
    lastCommitAt: "2026-12-25T19:07:18Z",
    licenseType: "MIT",
    licenseTier: "true-oss",
    licenseNote: "MIT — fully permissive. The test runner is free forever; Cypress Cloud (parallelization, dashboards) is an optional paid service.",
    isChinaOss: false,
    originRegion: "Global OSS · Cypress.io",
    minRamGb: 4,
    storageGb: 2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (Electron test runner)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 4GB CI runner"],
    selfHostCostNote: "₹0 locally and in your own CI",
    installCommand: "npm install --save-dev cypress",
    englishSetupSteps: [
      "From your web project run `npm install --save-dev cypress` and `npx cypress open` to launch the interactive runner and create your first spec.",
      "Write tests in `cypress/e2e/*.cy.js`: visit your app, use `cy.get(...).click()` and `cy.contains(...)`, and leverage `cy.intercept()` to stub flaky network calls.",
      "Run headless in CI with `npx cypress run --browser chromium` (record artifacts yourself); skip Cypress Cloud unless you specifically need hosted parallel runs.",
    ],
  },
  {
    slug: "rocketchat",
    name: "Rocket.Chat",
    tagline: "Self-hosted team chat with channels, threads, video calls, bots and omnichannel support — a full Slack alternative you control.",
    category: "Email & Comms",
    replacesSlugs: ["slack-pro"],
    replacesDisplay: "Slack Pro / team chat subscription",
    estimatedSavingsInr: 700,
    githubUrl: "https://github.com/RocketChat/Rocket.Chat",
    websiteUrl: "https://rocket.chat",
    githubStars: 46823,
    openIssues: 4765,
    lastCommitAt: "2026-12-25T07:02:30Z",
    licenseType: "MIT (core) + ee/ license",
    licenseTier: "source-available",
    licenseNote: "Core is MIT; files under `ee/` use a separate enterprise license. Self-hosting the community core is free, while some enterprise features require a paid license.",
    isChinaOss: false,
    originRegion: "Global OSS · Rocket.Chat Technologies",
    minRamGb: 8,
    storageGb: 10,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (app + MongoDB + replica set)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 8GB VPS"],
    selfHostCostNote: "₹0 Community edition self-hosted",
    installCommand: "docker compose up -d rocketchat rocketchat-mongo",
    englishSetupSteps: [
      "Start the Compose snippet below, then initialize the MongoDB replica set once with `docker exec -it zb-rocketchat-mongo mongosh --eval 'rs.initiate()'` and wait for Rocket.Chat to become healthy.",
      "Open http://localhost:3000, click Register to create the first admin user, then create a workspace and invite your team.",
      "Configure SMTP under Administration → Email for password resets, keep MongoDB on a private network and back up the `rocketchat_mongo_data` volume regularly.",
    ],
    dockerServiceName: "rocketchat",
    dockerPort: 3000,
    dockerServiceSnippet: `  rocketchat:
    image: rocketchat/rocket.chat:latest
    container_name: zb-rocketchat
    restart: unless-stopped
    ports:
      - "3000:3000"
    environment:
      - ROOT_URL=http://localhost:3000
      - MONGO_URL=mongodb://rocketchat-mongo:27017/rocketchat?replicaSet=rs0
      - MONGO_OPLOG_URL=mongodb://rocketchat-mongo:27017/local?replicaSet=rs0
    depends_on:
      - rocketchat-mongo
  rocketchat-mongo:
    image: mongo:8
    container_name: zb-rocketchat-mongo
    restart: unless-stopped
    command: ["--replSet", "rs0", "--bind_ip_all"]
    volumes:
      - rocketchat_mongo_data:/data/db`,
  },
  {
    slug: "element-web",
    name: "Element (Matrix)",
    tagline: "Open-source Matrix chat client for secure, federated team messaging — E2EE, voice/video rooms and self-hosted web or desktop apps.",
    category: "Email & Comms",
    replacesSlugs: ["slack-pro"],
    replacesDisplay: "Slack Pro / team chat subscription",
    estimatedSavingsInr: 700,
    githubUrl: "https://github.com/element-hq/element-web",
    websiteUrl: "https://element.io",
    githubStars: 13725,
    openIssues: 3651,
    lastCommitAt: "2026-12-25T15:55:32Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free to self-host and modify; if you expose a modified version as a network service, you must offer its source to users.",
    isChinaOss: false,
    originRegion: "Global OSS · Element / Matrix Foundation",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (desktop app or static web client)",
    testedHardware: ["MacBook Air M1 / 8GB", "Any modern browser"],
    selfHostCostNote: "₹0 client; Matrix homeserver (Synapse) is free to self-host separately",
    installCommand: "brew install --cask element",
    englishSetupSteps: [
      "Install the desktop app with `brew install --cask element`, or serve the web client with the Docker snippet below; connect it to matrix.org or your own Matrix homeserver.",
      "Sign in or create an account, join or create rooms, and enable encrypted rooms for private conversations and team spaces.",
      "The client is not a homeserver: for full data ownership self-host Synapse (or Dendrite/Conduit) and point Element at your server's discovery URL.",
    ],
    dockerServiceName: "element-web",
    dockerPort: 8080,
    dockerServiceSnippet: `  element-web:
    image: vectorim/element-web:latest
    container_name: zb-element-web
    restart: unless-stopped
    ports:
      - "8080:80"`,
  },
  {
    slug: "authelia",
    name: "Authelia",
    tagline: "Self-hosted SSO and 2FA portal for your services — single sign-on, TOTP/WebAuthn, passkeys and fine-grained access policies.",
    category: "Security & VPN",
    replacesSlugs: ["firebase-auth0"],
    replacesDisplay: "Auth0 / Okta SSO and two-factor authentication",
    estimatedSavingsInr: 2100,
    githubUrl: "https://github.com/authelia/authelia",
    websiteUrl: "https://www.authelia.com",
    githubStars: 30011,
    openIssues: 87,
    lastCommitAt: "2026-12-25T08:02:53Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. All core SSO, 2FA and policy features are free; no per-user pricing.",
    isChinaOss: false,
    originRegion: "Global OSS · Authelia community",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (tiny Go service)",
    testedHardware: ["MacBook Air M1 / 8GB", "1GB VPS"],
    selfHostCostNote: "₹0 self-hosted",
    installCommand: "docker compose up -d authelia",
    englishSetupSteps: [
      "Create an `authelia/` folder containing `configuration.yml` and `users.yml`: configure an identity provider (LLDAP, OpenLDAP or KV), session secrets, storage and a notifier such as SMTP.",
      "Generate strong random secrets (`openssl rand -hex 32`) for `jwt_secret`, `session.secret` and encryption keys, then start the Docker Compose snippet.",
      "Put Authelia behind a reverse proxy with HTTPS, configure the proxy's forward-auth endpoint, and protect services with `access_control` rules; test 2FA enrollment from http://localhost:9091.",
    ],
    dockerServiceName: "authelia",
    dockerPort: 9091,
    dockerServiceSnippet: `  authelia:
    image: authelia/authelia:latest
    container_name: zb-authelia
    restart: unless-stopped
    ports:
      - "9091:9091"
    volumes:
      - ./authelia:/config
    environment:
      - TZ=UTC`,
  },
  {
    slug: "openvpn",
    name: "OpenVPN",
    tagline: "Battle-tested open-source VPN daemon — route remote devices and site-to-site networks through your own server with certificate-based TLS security.",
    category: "Security & VPN",
    replacesSlugs: ["nordvpn"],
    replacesDisplay: "NordVPN / commercial VPN subscription",
    estimatedSavingsInr: 1000,
    githubUrl: "https://github.com/OpenVPN/openvpn",
    websiteUrl: "https://openvpn.net/community/",
    githubStars: 15032,
    openIssues: 279,
    lastCommitAt: "2026-12-25T18:09:16Z",
    licenseType: "GPL-2.0 (with OpenSSL exception)",
    licenseTier: "copyleft",
    licenseNote: "GPL-2.0 with an OpenSSL linking exception — free to run and modify; distributing modified binaries carries GPL source obligations.",
    isChinaOss: false,
    originRegion: "Global OSS · OpenVPN Inc. / community",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (client; 1GB VPS can host the server)",
    testedHardware: ["MacBook Air M1 / 8GB", "1GB VPS"],
    selfHostCostNote: "₹0 software + your VPS (~₹350–500/mo) instead of a VPN subscription",
    installCommand: "brew install openvpn",
    englishSetupSteps: [
      "On a Linux VPS install `openvpn` and `easy-rsa`, build a CA, server certificate and client certificates with `easyrsa`, then place them under `/etc/openvpn/server/`.",
      "Create `/etc/openvpn/server/server.conf` with `port 1194`, `proto udp`, `dev tun`, `server 10.8.0.0 255.255.255.0`, your CA/cert/key paths and `push \"redirect-gateway def1\"` if you want full-tunnel routing.",
      "Enable IPv4 forwarding and NAT (`iptables` / `ufw`) on the server, start `openvpn-server@server`, then import the generated `.ovpn` client profile into OpenVPN Connect or Tunnelblick and test from outside your LAN.",
    ],
  },
  {
    slug: "hugo",
    name: "Hugo",
    tagline: "Blazing-fast static site generator — Markdown content, thousands of themes, instant builds and zero server runtime or database.",
    category: "CMS & Docs",
    replacesSlugs: ["webflow", "squarespace"],
    replacesDisplay: "Webflow / Squarespace (marketing sites and blogs)",
    estimatedSavingsInr: 1200,
    githubUrl: "https://github.com/gohugoio/hugo",
    websiteUrl: "https://gohugo.io",
    githubStars: 91052,
    openIssues: 267,
    lastCommitAt: "2026-12-24T13:26:10Z",
    licenseType: "Apache-2.0",
    licenseTier: "true-oss",
    licenseNote: "Apache-2.0 — fully permissive. Themes carry their own licenses; the generator itself is free with no seat limits.",
    isChinaOss: false,
    originRegion: "Global OSS · Hugo community",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (builds thousands of pages in seconds)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 2GB CI"],
    selfHostCostNote: "₹0 software; host static files free on Cloudflare Pages, Netlify or GitHub Pages",
    installCommand: "brew install hugo",
    englishSetupSteps: [
      "Install with `brew install hugo`, then create a site with `hugo new site mysite && cd mysite && git init` and add a theme as a Git submodule.",
      "Write Markdown pages under `content/`, configure navigation and menus in `hugo.toml`, and preview locally with `hugo server -D` at http://localhost:1313.",
      "Build production files with `hugo --minify` into `public/` and deploy that folder to any static host; use the Docker Compose snippet below for a containerized preview.",
    ],
    dockerServiceName: "hugo",
    dockerPort: 1313,
    dockerServiceSnippet: `  hugo:
    image: hugomods/hugo:latest
    container_name: zb-hugo
    restart: unless-stopped
    entrypoint: ["hugo"]
    command: ["server", "--bind", "0.0.0.0", "--baseURL", "http://localhost:1313"]
    working_dir: /src
    ports:
      - "1313:1313"
    volumes:
      - ./site:/src`,
  },
  {
    slug: "ffmpeg",
    name: "FFmpeg",
    tagline: "The universal audio and video toolkit — convert, trim, compress, stream and transcode virtually any format from the command line.",
    category: "Video & Audio",
    replacesSlugs: [],
    replacesDisplay: "Paid cloud transcoding APIs / video converter subscriptions",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/FFmpeg/FFmpeg",
    websiteUrl: "https://ffmpeg.org",
    githubStars: 70448,
    openIssues: 3,
    lastCommitAt: "2026-12-25T14:53:17Z",
    licenseType: "LGPL-2.1+ (GPL-2.0+ optional)",
    licenseTier: "copyleft",
    licenseNote: "LGPL-2.1+ by default; enabling `--enable-gpl` and GPL-only components makes the build GPL-2.0+. Check codec licenses before redistributing binaries commercially.",
    isChinaOss: false,
    originRegion: "Global OSS · FFmpeg community",
    minRamGb: 4,
    storageGb: 1,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (CPU encoding; GPU encoding optional)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 2GB VPS"],
    selfHostCostNote: "₹0 — local encoding instead of per-minute cloud transcoding",
    installCommand: "brew install ffmpeg",
    englishSetupSteps: [
      "Install with `brew install ffmpeg` (or `sudo apt install ffmpeg` on Debian/Ubuntu), then verify codecs with `ffmpeg -version`.",
      "Convert or compress a video: `ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k output.mp4`; extract audio with `-vn` and trim with `-ss` / `-to`.",
      "Use `-c:v h264_videotoolbox` on macOS or `h264_nvenc` with an NVIDIA GPU for faster encodes, and inspect streams with `ffprobe` before automating batch jobs.",
    ],
  },
  {
    slug: "borgbackup",
    name: "BorgBackup",
    tagline: "Deduplicating, compressing and authenticated backups — client-side encryption, snapshot pruning and efficient remote backups over SSH.",
    category: "Backup & Sync",
    replacesSlugs: ["backblaze"],
    replacesDisplay: "Backblaze Personal / cloud backup subscription",
    estimatedSavingsInr: 750,
    githubUrl: "https://github.com/borgbackup/borg",
    websiteUrl: "https://www.borgbackup.org",
    githubStars: 14128,
    openIssues: 204,
    lastCommitAt: "2026-12-23T09:28:25Z",
    licenseType: "BSD-3-Clause",
    licenseTier: "true-oss",
    licenseNote: "BSD-3-Clause — fully permissive. Encryption and deduplication happen on your machine before data reaches any remote repository.",
    isChinaOss: false,
    originRegion: "Global OSS · Borg Collective",
    minRamGb: 4,
    storageGb: 2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "4GB OK (more RAM helps very large repositories)",
    testedHardware: ["MacBook Air M1 / 8GB", "Ubuntu 2GB VPS"],
    selfHostCostNote: "₹0 software + cheap external disk or object/SSH storage",
    installCommand: "brew install borgbackup",
    englishSetupSteps: [
      "Install with `brew install borgbackup` (or `sudo apt install borgbackup`), then initialize an encrypted repository: `borg init --encryption=repokey-blake2 /path/to/repo`.",
      "Create a snapshot with `borg create --stats --compression zstd /path/to/repo::backup-{now:%Y-%m-%d} ~/Documents ~/Projects`; every archive is deduplicated and encrypted.",
      "Add an SSH remote repository (e.g. `ssh://user@host/./backups`) for off-site copies, prune old snapshots with `borg prune --keep-daily 7 --keep-weekly 4` and test restores with `borg extract`.",
    ],
  },
  {
    slug: "upscayl",
    name: "Upscayl",
    tagline: "Free and open-source AI image upscaler — enhance low-resolution photos and artwork locally with Real-ESRGAN models and batch processing.",
    category: "Design & 3D",
    replacesSlugs: [],
    replacesDisplay: "Paid AI image upscalers / cloud credit subscriptions",
    estimatedSavingsInr: 0,
    githubUrl: "https://github.com/upscayl/upscayl",
    websiteUrl: "https://upscayl.org",
    githubStars: 54903,
    openIssues: 66,
    lastCommitAt: "2026-12-25T04:45:37Z",
    licenseType: "AGPL-3.0",
    licenseTier: "copyleft",
    licenseNote: "AGPL-3.0 — free to use locally and modify; if you redistribute a modified version or expose it as a network service, source must be offered under AGPL.",
    isChinaOss: false,
    originRegion: "Global OSS · Upscayl community",
    minRamGb: 8,
    storageGb: 2,
    gpuRequired: false,
    macSiliconNative: true,
    hardwareLabel: "8GB OK (Vulkan GPU recommended; CPU fallback works)",
    testedHardware: ["MacBook Air M1 / 8GB", "RTX 3060 / 12GB"],
    selfHostCostNote: "₹0 — runs offline on your own machine",
    installCommand: "brew install --cask upscayl",
    englishSetupSteps: [
      "Install with `brew install --cask upscayl` (or download it for Windows/Linux) and launch the app; images are processed locally and never uploaded.",
      "Select one image or a folder for batch mode, choose a Real-ESRGAN model (e.g. Digital Art or High Fidelity), set 4x upscale and an output folder.",
      "For large batches keep an eye on GPU memory, start with a small test image, and use PNG output when you need lossless results for print or further editing.",
    ],
  },
];
