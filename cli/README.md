# ossvault CLI

[![npm version](https://img.shields.io/npm/v/ossvault.svg)](https://www.npmjs.com/package/ossvault)

Kill the SaaS tax from your terminal.

The CLI reads the live OssVault catalog from
[ossvault.xyz/api/cli/catalog](https://ossvault.xyz/api/cli/catalog), so new tools,
swaps and presets reach your terminal without a new npm release.

## Quick start

```bash
npx ossvault check
```

## Commands

| Command | What it does |
| --- | --- |
| `npx ossvault check` | Detect total/free RAM, CPU cores, OS and Docker. Show tools that fit your laptop. |
| `npx ossvault list` | Browse all open-source tools A-Z in a searchable picker; pick one to see details. Docker tools can generate stack files; desktop/CLI apps show their install command directly. Also accepts a search term, e.g. `list ai`. |
| `npx ossvault up` | Start the last generated stack. Creates `.env` if missing, opens Docker Desktop on macOS if needed, and waits until containers are healthy (prints logs if one fails). |
| `npx ossvault down` | Stop the running stack. |
| `npx ossvault swap <paid-tool>` | Show free open-source swaps with license, RAM need, stars and install command. |
| `npx ossvault init` | Interactive checklist of paid apps. Writes `docker-compose.yml`, `.env.example` and `README.md` for Docker swaps; native-only picks just show install commands. |
| `npx ossvault pull <slugs...>` | Generate stack files for Docker tool slugs; desktop/CLI-only slugs print native install commands without touching stack files. |
| `npx ossvault stack <preset>` | Generate a pre-wired preset and start it with `docker compose up -d`. |
| `npx ossvault stack --list` | List all presets. |

### Examples

```bash
npx ossvault check
npx ossvault list
npx ossvault list ai
npx ossvault up
npx ossvault down
npx ossvault swap cursor
npx ossvault swap postman
npx ossvault init
npx ossvault pull continue-dev hoppscotch glitchtip
npx ossvault stack ai-8gb
npx ossvault stack fullstack --no-up
npx ossvault init --paid cursor-pro,postman,linear --force
```

### Presets

| Preset | Tools |
| --- | --- |
| `ai-8gb` | Ollama, Qdrant, Open Notebook |
| `fullstack` | Hoppscotch, PocketBase, GlitchTip, Gitea |
| `automation` | n8n, Activepieces, Uptime Kuma |
| `selfhost-core` | Homepage, Uptime Kuma, Vaultwarden, Umami |
| `student-8gb` | Actual Budget, Wallos, Memos, Stirling PDF |

## Options

| Option | Use |
| --- | --- |
| `--offline` | Use the cached catalog in `~/.ossvault/catalog.json`; no network. |
| `--refresh` | Re-download the catalog before running. |
| `--force` | Overwrite existing stack files without asking. |
| `--up` | Start containers after `pull` or `init`. |
| `--no-up` | Generate files only (`stack`). |
| `--paid <slugs>` | Non-interactive `init` with comma-separated paid app slugs. |
| `--json` | `check`/`list`: print machine-readable JSON. |
| `-h, --help` | Show help. |
| `-v, --version` | Show version. |

## Environment

| Variable | Default | Use |
| --- | --- | --- |
| `OSSVAULT_API_URL` | `https://ossvault.xyz` | Point the CLI at a local or staging site. |

```bash
OSSVAULT_API_URL=http://localhost:3000 npx ossvault check
```

## Safety

- The CLI never edits files silently. It asks before it overwrites an existing
  `docker-compose.yml`, `.env.example` or `README.md`, and keeps a `.bak`
  backup of each overwritten file.
- Native desktop/CLI-only tools never write or overwrite Docker stack files.
- `stack` starts containers by default. Use `--no-up` to only write files.
- Read `.env.example` and replace placeholder secrets before you expose a self-hosted
  service to the internet.
- License strings come from the OssVault catalog. Self-hosting removes software fees,
  not electricity or VPS costs.

## Development

```bash
cd cli
npm install
npm run build
node dist/index.js --help
```

Data source: `https://ossvault.xyz/api/cli/catalog` (built from `src/data` in the main repo).
