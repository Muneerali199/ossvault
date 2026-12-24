import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { loadCatalog, type CatalogSource } from "./catalog.js";
import { generateStackBundle } from "./compose.js";
import { composeDown, composeStatus, composeUp } from "./docker.js";
import {
  code,
  errorMessage,
  errorText,
  formatInr,
  formatStars,
  heading,
  label,
  successText,
} from "./format.js";
import {
  detectDocker,
  detectHardware,
  toolsThatFit,
  type DockerInfo,
  type HardwareInfo,
} from "./hardware.js";
import type { CliCatalog, CliPaid, CliPreset, CliTool } from "./types.js";

export type Flags = Record<string, string | true>;

function hasFlag(flags: Flags, name: string): boolean {
  return flags[name] !== undefined;
}

function flagValue(flags: Flags, name: string): string | undefined {
  const value = flags[name];
  return typeof value === "string" ? value : undefined;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/^-+|-+$/g, "");
}

function humanNormalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const STATE_DIR = join(homedir(), ".ossvault");
const LAST_STACK_FILE = join(STATE_DIR, "last-stack");

function rememberStackDir(dir: string): void {
  try {
    mkdirSync(STATE_DIR, { recursive: true });
    writeFileSync(LAST_STACK_FILE, dir, "utf8");
  } catch {
    // Best effort only.
  }
}

function lastStackDir(): string | undefined {
  try {
    const dir = readFileSync(LAST_STACK_FILE, "utf8").trim();
    if (dir && existsSync(join(dir, "docker-compose.yml"))) return dir;
  } catch {
    // Fall through to the default stack folder.
  }
  const fallback = join(homedir(), "ossvault-stacks");
  return existsSync(join(fallback, "docker-compose.yml")) ? fallback : undefined;
}

function resolveStackDir(): string | undefined {
  if (existsSync(join(process.cwd(), "docker-compose.yml"))) {
    return process.cwd();
  }
  return lastStackDir();
}

function loadOptions(flags: Flags) {
  return {
    offline: hasFlag(flags, "offline"),
    refresh: hasFlag(flags, "refresh"),
  };
}

async function loadCatalogFor(
  flags: Flags,
  options: { quiet?: boolean } = {}
): Promise<{ catalog: CliCatalog; source: CatalogSource }> {
  if (options.quiet || !process.stdout.isTTY) {
    return loadCatalog(loadOptions(flags));
  }

  const spinner = p.spinner();
  spinner.start("Loading OssVault catalog...");
  try {
    const result = await loadCatalog(loadOptions(flags));
    spinner.stop(
      `Catalog ready: ${result.catalog.stats.tools} tools, ${
        result.catalog.stats.paidTools
      } paid apps (${result.source === "cache" ? "cached" : "live"})`
    );
    return result;
  } catch (err) {
    spinner.stop("Could not load the OssVault catalog");
    throw err;
  }
}

function findPaid(catalog: CliCatalog, query: string): CliPaid | undefined {
  const slug = normalize(query);
  const human = humanNormalize(query);
  const paid = catalog.paid;
  if (!slug) return undefined;

  return (
    paid.find((item) => item.slug === slug) ??
    paid.find((item) => humanNormalize(item.name) === human) ??
    paid.find((item) => item.slug.startsWith(slug)) ??
    paid.find((item) => humanNormalize(item.name).startsWith(human)) ??
    paid.find((item) => item.slug.includes(slug)) ??
    paid.find((item) => humanNormalize(item.name).includes(human))
  );
}

function findTool(catalog: CliCatalog, query: string): CliTool | undefined {
  const slug = normalize(query);
  const human = humanNormalize(query);
  const tools = catalog.tools;
  if (!slug) return undefined;

  return (
    tools.find((item) => item.slug === slug) ??
    tools.find((item) => humanNormalize(item.name) === human) ??
    tools.find((item) => item.slug.startsWith(slug)) ??
    tools.find((item) => humanNormalize(item.name).startsWith(human)) ??
    tools.find((item) => item.slug.includes(slug)) ??
    tools.find((item) => humanNormalize(item.name).includes(human))
  );
}

function toolBySlug(catalog: CliCatalog, slug: string): CliTool | undefined {
  return catalog.tools.find((t) => t.slug === slug);
}

function hardwareLine(tool: CliTool): string {
  return tool.gpuRequired
    ? `${tool.minRamGb}GB+ RAM + GPU`
    : `${tool.minRamGb}GB+ RAM`;
}

function dockerText(docker: DockerInfo): string {
  if (!docker.installed) {
    return errorText("not found - install Docker Desktop before running stacks");
  }
  const bits = [`Docker ${docker.version ?? ""}`.trim()];
  if (docker.compose) bits.push(`Compose ${docker.composeVersion ?? ""}`.trim());
  else bits.push("Compose plugin missing");
  if (!docker.running) {
    bits.push(errorText("daemon not running - start Docker Desktop"));
  }
  return bits.join(" · ");
}

function printPresets(catalog: CliCatalog): void {
  console.log(heading("Available presets"));
  for (const preset of catalog.presets) {
    const ram = preset.maxRamGb ? ` · ${preset.maxRamGb}GB friendly` : "";
    console.log(
      `  ${code(preset.slug.padEnd(14))} ${pc.bold(preset.name)}${label(ram)}`
    );
    console.log(`  ${" ".repeat(15)}${label(preset.description)}`);
    console.log(
      `  ${" ".repeat(15)}${label(`Tools: ${preset.toolSlugs.join(", ")}`)}`
    );
  }
}

async function writeStackFiles(
  dir: string,
  bundle: ReturnType<typeof generateStackBundle>,
  options: { force: boolean }
): Promise<boolean> {
  const entries = [
    { name: "docker-compose.yml", content: bundle.dockerCompose },
    { name: ".env.example", content: bundle.envExample },
    { name: "README.md", content: bundle.readme },
  ];
  const existing = entries
    .filter((entry) => existsSync(join(dir, entry.name)))
    .map((entry) => entry.name);

  if (existing.length > 0 && !options.force) {
    if (!process.stdin.isTTY || !process.stdout.isTTY) {
      throw new Error(
        `These files already exist in ${dir}: ${existing.join(
          ", "
        )}. Re-run with --force to overwrite them.`
      );
    }
    console.log(
      `  ${label(`Existing files will be saved as .bak before overwriting in ${dir}.`)}`
    );
    const overwrite = await p.confirm({
      message: `Overwrite existing ${existing.join(", ")}?`,
      initialValue: false,
    });
    if (p.isCancel(overwrite) || !overwrite) {
      p.cancel("Cancelled. No files were changed.");
      return false;
    }
  }

  const backups: string[] = [];
  for (const entry of entries) {
    const target = join(dir, entry.name);
    if (existsSync(target)) {
      const backup = `${target}.bak`;
      copyFileSync(target, backup);
      backups.push(entry.name);
    }
    writeFileSync(target, entry.content, "utf8");
  }
  if (backups.length > 0) {
    console.log(
      `  ${successText("Backed up")} ${backups
        .map((name) => `${name}.bak`)
        .join(", ")}`
    );
  }
  rememberStackDir(dir);
  return true;
}

function printNativeInstall(tools: CliTool[]): void {
  console.log("");
  console.log(heading("Native install — no Docker needed"));
  for (const tool of tools) {
    console.log(`  ${pc.bold(tool.name)} ${code(tool.slug)}`);
    console.log(`    ${code(tool.installCommand)}`);
  }
  console.log("");
  console.log(
    `  ${label("These are desktop/CLI apps, so no stack files were written or overwritten.")}`
  );
  console.log(
    `  ${label("Details:")} ${code(`ossvault list ${tools[0]?.slug ?? ""}`)}`
  );
}

function printBundleSummary(
  bundle: ReturnType<typeof generateStackBundle>,
  tools: CliTool[],
  directory: string
): void {
  console.log("");
  console.log(`  ${successText("Files written")} in ${directory}`);
  console.log(`    - docker-compose.yml`);
  console.log(`    - .env.example`);
  console.log(`    - README.md`);
  console.log("");
  console.log(
    `  ${label("Tools")}          ${tools.map((t) => t.name).join(", ")}`
  );
  console.log(
    `  ${label("Docker services")} ${bundle.includedCount} · ${label("Est. RAM")} ~${
      bundle.totalRamGb
    }GB · ${label("Savings")} ${formatInr(bundle.annualSavingsInr)}/yr`
  );
  if (bundle.skippedCliOnly.length > 0) {
    console.log(
      `  ${label("Native installs")} ${bundle.skippedCliOnly
        .map((t) => `${t.name} (${t.installCommand})`)
        .join(", ")}`
    );
  }
  if (bundle.includedCount === 0) {
    console.log(
      `  ${pc.yellow(
        "None of the selected tools ship a Docker service. Follow README.md for native install commands."
      )}`
    );
  }
}

function printManualStart(bundle?: ReturnType<typeof generateStackBundle>): void {
  console.log("");
  console.log(`  Next steps:`);
  if (bundle && bundle.includedCount === 0) {
    console.log(
      `    Open ${code("README.md")} and run the native install commands (this stack has no Docker services).`
    );
    return;
  }
  console.log(`    ${code("ossvault up")}   (starts Docker Desktop if needed)`);
}

function printToolDetails(tool: CliTool, catalog: CliCatalog): void {
  console.log(heading(`${tool.name} (${tool.slug})`));
  console.log(`  ${tool.tagline}`);
  console.log(
    `  ${tool.licenseType} · ${hardwareLine(tool)} · ${formatStars(
      tool.githubStars
    )} stars`
  );
  console.log(`  Category: ${tool.category}`);
  console.log(`  Replaces: ${tool.replacesDisplay}`);
  console.log(`  Install:  ${code(tool.installCommand)}`);
  console.log(`  Repo:     ${tool.githubUrl}`);
  console.log(`  License:  ${tool.licenseNote}`);
  if (tool.dockerServiceSnippet) {
    console.log(
      `  Docker:   available via ${code(
        `npx ossvault pull ${tool.slug}`
      )} (port ${tool.dockerPort ?? "see README"})`
    );
  } else {
    console.log("  Docker:   none - run the native install command above.");
  }
  console.log(
    `  Web:      ${catalog.site}/tools/${tool.slug}`
  );
}

async function resolveToolsForPaidSelection(
  catalog: CliCatalog,
  paidSlugs: string[]
): Promise<{ tools: CliTool[]; skipped: string[]; pairs: string[] }> {
  const tools: CliTool[] = [];
  const skipped: string[] = [];
  const pairs: string[] = [];
  const used = new Set<string>();

  for (const rawSlug of paidSlugs) {
    const paid = findPaid(catalog, rawSlug);
    if (!paid) {
      skipped.push(`${rawSlug} (unknown paid app)`);
      continue;
    }
    const swapSlug =
      paid.defaultSwap ||
      paid.alternatives.find((slug) => Boolean(toolBySlug(catalog, slug)));
    const tool = swapSlug ? toolBySlug(catalog, swapSlug) : undefined;
    if (!tool) {
      skipped.push(`${paid.name} (no mapped swap yet)`);
      continue;
    }
    if (!used.has(tool.slug)) {
      used.add(tool.slug);
      tools.push(tool);
    }
    pairs.push(`${paid.name} -> ${tool.name}`);
  }

  return { tools, skipped, pairs };
}

/* ------------------------------- check ------------------------------- */

export async function runCheck(flags: Flags): Promise<void> {
  const json = hasFlag(flags, "json");
  const hardware: HardwareInfo = detectHardware();
  const docker: DockerInfo = await detectDocker();
  const { catalog, source } = await loadCatalogFor(flags, { quiet: json });
  const fit = toolsThatFit(catalog.tools, hardware.totalRamGb);
  const ramWhole = Math.round(hardware.totalRamGb);
  const free = hardware.freeRamGb.toFixed(1);
  const isLight = ramWhole <= 8;
  const unusual = catalog.tools.length - fit.length;

  if (json) {
    console.log(
      JSON.stringify(
        {
          hardware,
          docker,
          catalog: {
            source,
            generatedAt: catalog.generatedAt,
            tools: catalog.stats.tools,
            fitCount: fit.length,
            fitSlugs: fit.map((t) => t.slug),
            presetsThatFit: catalog.presets.filter(
              (preset) => !preset.maxRamGb || preset.maxRamGb <= ramWhole
            ),
          },
        },
        null,
        2
      )
    );
    return;
  }

  console.log(heading("OssVault hardware check"));
  console.log(`  ${label("OS")}      ${hardware.osLabel} ${hardware.osRelease} (${hardware.arch})`);
  console.log(`  ${label("CPU")}     ${hardware.cpuCores} cores · ${hardware.cpuModel}`);
  console.log(
    `  ${label("RAM")}     ${ramWhole}GB total · ${free}GB free right now`
  );
  console.log(`  ${label("Docker")}  ${dockerText(docker)}`);
  console.log("");

  if (isLight) {
    console.log(
      `Detected ${ramWhole}GB RAM (${free}GB free) - showing only lightweight tools that won't choke your laptop.`
    );
  } else {
    console.log(
      `Detected ${ramWhole}GB RAM (${free}GB free) - showing tools that fit this machine.`
    );
  }
  console.log(
    `  ${successText(String(fit.length))} of ${catalog.tools.length} tools fit this machine.`
  );
  if (unusual > 0) {
    console.log(
      `  ${unusual} tools need more RAM or a dedicated GPU and are hidden for now.`
    );
  }

  const picks = [...fit]
    .sort((a, b) => b.githubStars - a.githubStars)
    .slice(0, 5);
  if (picks.length > 0) {
    console.log("");
    console.log(heading("Popular tools that fit"));
    for (const tool of picks) {
      console.log(
        `  ${pc.bold(tool.name)} ${code(tool.slug)} · ${tool.licenseType} · ${hardwareLine(
          tool
        )} · ${formatStars(tool.githubStars)} stars`
      );
      console.log(`    ${label(tool.tagline)}`);
    }
  }

  const fitPresets = catalog.presets.filter(
    (preset) => !preset.maxRamGb || preset.maxRamGb <= ramWhole
  );
  console.log("");
  console.log(heading("Next steps"));
  console.log(`  ${code("npx ossvault swap cursor")}         find a free swap for a paid app`);
  console.log(
    `  ${code(
      `npx ossvault stack ${fitPresets[0]?.slug ?? catalog.presets[0]?.slug ?? "ai-8gb"}`
    )}    generate and start a preset`
  );
  console.log(`  ${code("npx ossvault init")}               pick swaps interactively`);
}

/* ------------------------------- swap ------------------------------- */

export async function runSwap(
  positionals: string[],
  flags: Flags
): Promise<void> {
  const query = positionals.join(" ").trim();
  const { catalog } = await loadCatalogFor(flags);

  if (!query) {
    throw new Error(
      "Give a paid app name or slug. Example: npx ossvault swap cursor"
    );
  }

  const paid = findPaid(catalog, query);
  if (paid) {
    const swaps = paid.alternatives
      .map((slug) => toolBySlug(catalog, slug))
      .filter((t): t is CliTool => Boolean(t));

    console.log(heading(`${paid.name} -> free open-source swaps`));
    console.log(
      `  ${label(paid.shortDesc)} · ${formatInr(paid.monthlyCostInr)}/mo (~${formatInr(
        paid.monthlyCostInr * 12
      )}/yr)`
    );
    if (paid.monthlyCostInr === 0) {
      console.log(`  ${label("No monthly bill to kill here, but here are the free swaps:")}`);
    }
    console.log("");

    const shown = swaps.slice(0, 5);
    if (shown.length === 0) {
      console.log("  No open-source swap is mapped for this app yet.");
      console.log(
        `  See ${catalog.site}/alternatives/${paid.slug} or check back after the next catalog update.`
      );
      return;
    }

    shown.forEach((tool, index) => {
      console.log(
        `  ${pc.bold(`${index + 1}. ${tool.name}`)} ${code(tool.slug)}`
      );
      console.log(
        `     ${tool.licenseType} · ${hardwareLine(tool)} · ${
          tool.gpuRequired ? "GPU required" : "CPU only"
        } · ${formatStars(tool.githubStars)} stars`
      );
      console.log(`     ${tool.tagline}`);
      console.log(`     Install: ${code(tool.installCommand)}`);
      console.log(`     Repo:    ${tool.githubUrl}`);
      console.log("");
    });

    if (swaps.length > shown.length) {
      console.log(
        `  +${swaps.length - shown.length} more at ${catalog.site}/alternatives/${paid.slug}`
      );
    }
    console.log(
      `  Add to a stack: ${code(
        `npx ossvault pull ${shown
          .slice(0, 4)
          .map((t) => t.slug)
          .join(" ")}`
      )}`
    );
    return;
  }

  const tool = findTool(catalog, query);
  if (tool) {
    printToolDetails(tool, catalog);
    return;
  }

  const token = humanNormalize(query).split(" ")[0] ?? "";
  const suggestions = catalog.paid
    .filter(
      (item) =>
        token.length > 1 &&
        (humanNormalize(item.name).includes(token) ||
          item.slug.includes(normalize(token)))
    )
    .slice(0, 5);

  console.log(errorText(`No paid app or tool matches "${query}".`));
  if (suggestions.length > 0) {
    console.log("Did you mean:");
    for (const item of suggestions) {
      console.log(`  ${code(`npx ossvault swap ${item.slug}`)}  (${item.name})`);
    }
  } else {
    console.log("Try one of these:");
    for (const example of ["cursor", "postman", "notion", "vercel", "sentry", "linear"]) {
      console.log(`  ${code(`npx ossvault swap ${example}`)}`);
    }
  }
  process.exitCode = 1;
}

/* ------------------------------- init ------------------------------- */

export async function runInit(flags: Flags): Promise<void> {
  const { catalog } = await loadCatalogFor(flags);
  const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY);
  const paidFlag = flagValue(flags, "paid");
  let paidSlugs: string[] = [];

  if (paidFlag) {
    paidSlugs = paidFlag
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    if (paidSlugs.length === 0) {
      throw new Error(
        "--paid needs at least one paid app slug. Example: --paid cursor-pro,postman"
      );
    }
  } else {
    if (!interactive) {
      throw new Error(
        "init is interactive. Run it in a real terminal, or use: npx ossvault init --paid cursor-pro,postman"
      );
    }

    p.intro(heading("OssVault stack builder"));
    console.log(
      `  ${label(
        "Pick the paid apps you want to replace. OssVault maps each one to its best free open-source swap."
      )}`
    );
    console.log("");

    const curated = catalog.paid.slice(0, 24);
    const chosen = await p.multiselect({
      message: "Select paid apps (space to tick, enter to confirm):",
      required: true,
      options: curated.map((item) => ({
        value: item.slug,
        label: `${item.name} (${formatInr(item.monthlyCostInr)}/mo)`,
        hint: item.category,
      })),
    });
    if (p.isCancel(chosen)) {
      p.cancel("Cancelled. No files were written.");
      return;
    }
    paidSlugs = chosen as string[];
  }

  const { tools, skipped, pairs } = await resolveToolsForPaidSelection(
    catalog,
    paidSlugs
  );

  if (tools.length === 0) {
    throw new Error(
      `No mapped open-source tools for: ${paidSlugs.join(
        ", "
      )}. Try npx ossvault swap <app> to check available swaps.`
    );
  }

  console.log("");
  console.log(heading("Your stack"));
  for (const pair of pairs) {
    console.log(`  ${successText("+")} ${pair}`);
  }
  for (const note of skipped) {
    console.log(`  ${label("-")} Skipped ${label(note)}`);
  }
  console.log("");

  const bundle = generateStackBundle(tools, { site: catalog.site });
  if (bundle.includedCount === 0) {
    printNativeInstall(tools);
    if (interactive) p.outro("Done. Run the native install command above.");
    return;
  }
  const wrote = await writeStackFiles(process.cwd(), bundle, {
    force: hasFlag(flags, "force"),
  });
  if (!wrote) return;

  printBundleSummary(bundle, tools, process.cwd());

  let start = hasFlag(flags, "up");
  if (!start && !hasFlag(flags, "no-up") && interactive) {
    const docker = await detectDocker();
    if (docker.compose && docker.running) {
      const answer = await p.confirm({
        message: "Start the stack now with docker compose up -d?",
        initialValue: false,
      });
      if (!p.isCancel(answer)) start = Boolean(answer);
    }
  }

  if (start) {
    const docker = await detectDocker();
    if (!docker.installed || !docker.compose || !docker.running) {
      console.log("");
      console.log(heading("Docker is not ready"));
      console.log(`  ${dockerText(docker)}`);
      printManualStart(bundle);
      return;
    }
    console.log("");
    console.log(heading("Starting stack"));
    const code = await composeUp(process.cwd());
    if (code !== 0) {
      console.log(errorText(`docker compose exited with code ${code}.`));
      printManualStart(bundle);
      process.exitCode = 1;
      return;
    }
    console.log(successText("Stack started. Run `docker compose ps` to check services."));
  } else {
    printManualStart(bundle);
  }

  if (interactive) p.outro("Done. Kill the SaaS tax.");
}

/* ------------------------------- pull ------------------------------- */

export async function runPull(
  positionals: string[],
  flags: Flags
): Promise<void> {
  const { catalog } = await loadCatalogFor(flags);
  const rawQueries = positionals
    .flatMap((value) => value.split(","))
    .map((value) => value.trim())
    .filter(Boolean);

  if (rawQueries.length === 0) {
    throw new Error(
      "Give one or more tool slugs. Example: npx ossvault pull continue-dev hoppscotch glitchtip"
    );
  }

  const tools: CliTool[] = [];
  const used = new Set<string>();
  const unknown: string[] = [];
  for (const query of rawQueries) {
    const tool = findTool(catalog, query);
    if (!tool) {
      unknown.push(query);
      continue;
    }
    if (!used.has(tool.slug)) {
      used.add(tool.slug);
      tools.push(tool);
    }
  }

  if (unknown.length > 0) {
    throw new Error(
      `Unknown tool${unknown.length === 1 ? "" : "s"}: ${unknown.join(
        ", "
      )}. Find slugs with npx ossvault swap <paid-app>.`
    );
  }

  console.log(heading("Selected tools"));
  console.log(`  ${tools.map((t) => `${t.name} (${t.slug})`).join(", ")}`);

  const bundle = generateStackBundle(tools, { site: catalog.site });
  if (bundle.includedCount === 0) {
    printNativeInstall(tools);
    return;
  }
  const wrote = await writeStackFiles(process.cwd(), bundle, {
    force: hasFlag(flags, "force"),
  });
  if (!wrote) return;

  printBundleSummary(bundle, tools, process.cwd());

  if (hasFlag(flags, "up")) {
    const docker = await detectDocker();
    if (!docker.installed || !docker.compose || !docker.running) {
      console.log("");
      console.log(heading("Docker is not ready"));
      console.log(`  ${dockerText(docker)}`);
      printManualStart(bundle);
      return;
    }
    console.log("");
    console.log(heading("Starting stack"));
    const code = await composeUp(process.cwd());
    if (code !== 0) {
      console.log(errorText(`docker compose exited with code ${code}.`));
      printManualStart(bundle);
      process.exitCode = 1;
      return;
    }
    console.log(successText("Stack started. Run `docker compose ps` to check services."));
  } else {
    printManualStart(bundle);
  }
}

/* ------------------------------- stack ------------------------------- */

export async function runStack(
  positionals: string[],
  flags: Flags
): Promise<void> {
  const { catalog } = await loadCatalogFor(flags);

  if (hasFlag(flags, "list") || positionals.length === 0) {
    printPresets(catalog);
    console.log("");
    console.log(`  Run: ${code("npx ossvault stack ai-8gb")}`);
    return;
  }

  const query = positionals.join(" ");
  const preset: CliPreset | undefined =
    catalog.presets.find((item) => item.slug === normalize(query)) ??
    catalog.presets.find(
      (item) => humanNormalize(item.name) === humanNormalize(query)
    );

  if (!preset) {
    console.log(errorText(`Unknown preset "${query}".`));
    console.log("");
    printPresets(catalog);
    process.exitCode = 1;
    return;
  }

  const tools: CliTool[] = [];
  const missing: string[] = [];
  for (const slug of preset.toolSlugs) {
    const tool = toolBySlug(catalog, slug);
    if (tool) tools.push(tool);
    else missing.push(slug);
  }
  if (tools.length === 0) {
    throw new Error(`Preset "${preset.slug}" has no valid tools in the catalog.`);
  }

  const hardware = detectHardware();
  const ramWhole = Math.round(hardware.totalRamGb);
  const minNeeded = Math.max(...tools.map((t) => t.minRamGb), 4);

  console.log(heading(`${preset.name} (${preset.slug})`));
  console.log(`  ${preset.description}`);
  console.log("");
  for (const tool of tools) {
    console.log(
      `  ${successText("+")} ${pc.bold(tool.name)} ${code(tool.slug)} · ${
        tool.licenseType
      } · ${hardwareLine(tool)}${
        tool.dockerPort ? ` · localhost:${tool.dockerPort}` : " · native install"
      }`
    );
  }
  if (missing.length > 0) {
    console.log(`  ${label(`Skipped missing catalog slugs: ${missing.join(", ")}`)}`);
  }
  console.log("");
  console.log(
    `  ${label("Your RAM")} ${ramWhole}GB (${hardware.freeRamGb.toFixed(
      1
    )}GB free) · ${label("Preset needs at least")} ${minNeeded}GB`
  );
  if (ramWhole < minNeeded) {
    console.log(
      `  ${errorText(
        `Warning: your laptop has ${ramWhole}GB RAM, but this stack needs at least ${minNeeded}GB. It may run slowly.`
      )}`
    );
  }

  const bundle = generateStackBundle(tools, { site: catalog.site });
  if (bundle.includedCount === 0) {
    printNativeInstall(tools);
    return;
  }
  if (preset.maxRamGb && bundle.totalRamGb > preset.maxRamGb) {
    console.log(
      `  ${pc.yellow(
        `Note: this preset is marked ${preset.maxRamGb}GB friendly, but running all services together may need ~${bundle.totalRamGb}GB.`
      )}`
    );
  }

  const wrote = await writeStackFiles(process.cwd(), bundle, {
    force: hasFlag(flags, "force"),
  });
  if (!wrote) return;

  printBundleSummary(bundle, tools, process.cwd());

  if (hasFlag(flags, "no-up")) {
    printManualStart(bundle);
    return;
  }

  const docker = await detectDocker();
  if (!docker.installed || !docker.compose || !docker.running) {
    console.log("");
    console.log(heading("Docker is not ready"));
    console.log(`  ${dockerText(docker)}`);
    printManualStart(bundle);
    return;
  }

  console.log("");
  console.log(heading("Starting stack with docker compose up -d"));
  const exitCode = await composeUp(process.cwd());
  if (exitCode !== 0) {
    console.log(errorText(`docker compose exited with code ${exitCode}.`));
    printManualStart(bundle);
    process.exitCode = 1;
    return;
  }
  console.log(successText("Stack started. Run `docker compose ps` to check services."));
}



/* ------------------------------ up / down ------------------------------ */

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ensureDockerRunning(): Promise<DockerInfo> {
  let docker = await detectDocker();
  if (!docker.installed || docker.running) return docker;
  if (process.platform !== "darwin") return docker;

  console.log(`  ${label("Docker Desktop band hai - start kar rahe hain...")}`);
  try {
    const { execFile } = await import("node:child_process");
    const { promisify } = await import("node:util");
    await promisify(execFile)("open", ["-a", "Docker"], { timeout: 5000 });
  } catch {
    return docker;
  }
  for (let attempt = 0; attempt < 45; attempt += 1) {
    await sleep(2000);
    docker = await detectDocker();
    if (docker.running) return docker;
  }
  return docker;
}

function composePorts(composeFile: string): number[] {
  try {
    const raw = readFileSync(composeFile, "utf8");
    const ports = new Set<number>();
    for (const match of raw.matchAll(/^[ \t]*-[ \t]*["']?(\d{2,5}):\d+/gm)) {
      ports.add(Number(match[1]));
    }
    return [...ports];
  } catch {
    return [];
  }
}


async function waitForStack(dir: string): Promise<boolean> {
  const deadline = Date.now() + 60000;
  let lastRows: Awaited<ReturnType<typeof composeStatus>> = [];
  while (Date.now() < deadline) {
    await sleep(2000);
    const rows = await composeStatus(dir);
    if (rows.length === 0) continue;
    lastRows = rows;
    const failed = rows.find(
      (row) =>
        (row.State === "exited" || row.State === "dead") &&
        (row.ExitCode ?? 0) !== 0
    );
    if (failed) {
      console.log(errorText(`${failed.Service} failed to start.`));
      const docker = await detectDocker();
      if (docker.running) {
        const { execFile } = await import("node:child_process");
        const { promisify } = await import("node:util");
        try {
          const { stdout, stderr } = await promisify(execFile)(
            "docker",
            ["compose", "logs", "--tail", "25", failed.Service],
            { cwd: dir, timeout: 10000, windowsHide: true }
          );
          console.log(label((stdout + stderr).trim()));
        } catch {
          // Logs are best effort.
        }
      }
      return false;
    }
    if (rows.some((row) => row.State === "restarting")) continue;
    const allSettled = rows.every((row) => {
      if (row.State === "exited") return (row.ExitCode ?? 0) === 0;
      if (row.State !== "running") return false;
      if (row.Health === "unhealthy") return false;
      if (row.Health === "starting") return false;
      return true;
    });
    if (allSettled) return true;
  }
  const stuck = lastRows
    .filter((row) => row.State !== "running" && row.State !== "exited")
    .map((row) => row.Service);
  if (stuck.length > 0) {
    console.log(errorText(`Services still not ready: ${stuck.join(", ")}`));
  }
  return false;
}

export async function runUp(): Promise<void> {
  const dir = resolveStackDir();
  if (!dir) {
    throw new Error(
      "No docker-compose.yml found here. Run ossvault init or ossvault pull first."
    );
  }
  rememberStackDir(dir);
  const composeFile = join(dir, "docker-compose.yml");
  const ports = composePorts(composeFile);
  if (ports.length === 0) {
    console.log(heading("This stack has no Docker services"));
    console.log(`  ${label(`Open ${dir}/README.md for native install commands.`)}`);
    return;
  }

  const envExample = join(dir, ".env.example");
  const envFile = join(dir, ".env");
  if (existsSync(envExample) && !existsSync(envFile)) {
    writeFileSync(envFile, readFileSync(envExample, "utf8"), "utf8");
    console.log(`  ${successText("Created")} .env from .env.example`);
  }

  console.log(heading("Starting stack"));
  console.log(`  ${label("Folder")} ${dir}`);
  const docker = await ensureDockerRunning();
  if (!docker.installed || !docker.compose || !docker.running) {
    console.log("");
    console.log(heading("Docker is not ready"));
    console.log(`  ${dockerText(docker)}`);
    console.log(`  ${label("Start Docker Desktop, then run ossvault up again.")}`);
    process.exitCode = 1;
    return;
  }

  const exitCode = await composeUp(dir);
  if (exitCode !== 0) {
    console.log(errorText(`docker compose exited with code ${exitCode}.`));
    process.exitCode = 1;
    return;
  }

  const ready = await waitForStack(dir);
  if (!ready) {
    console.log(`  ${label("Check logs:")} ${code(`cd ${dir} && docker compose logs`)}`);
    process.exitCode = 1;
    return;
  }

  console.log(successText("Stack started."));
  for (const port of ports) {
    console.log(`  ${code(`http://localhost:${port}`)}`);
  }
  console.log(`  ${label("Stop:")} ${code("ossvault down")}`);
}

export async function runDown(): Promise<void> {
  const dir = resolveStackDir();
  if (!dir) {
    throw new Error(
      "No docker-compose.yml found here. Run ossvault init or ossvault pull first."
    );
  }
  const docker = await detectDocker();
  if (!docker.installed || !docker.compose || !docker.running) {
    console.log(heading("Docker is not ready"));
    console.log(`  ${dockerText(docker)}`);
    process.exitCode = 1;
    return;
  }
  console.log(heading("Stopping stack"));
  console.log(`  ${label("Folder")} ${dir}`);
  const exitCode = await composeDown(dir);
  if (exitCode !== 0) {
    console.log(errorText(`docker compose exited with code ${exitCode}.`));
    process.exitCode = 1;
    return;
  }
  console.log(successText("Stack stopped."));
}

/* -------------------------------- list -------------------------------- */

function searchText(tool: CliTool): string {
  return [
    tool.name,
    tool.slug,
    tool.category,
    tool.tagline,
    tool.replacesDisplay,
    tool.licenseType,
  ]
    .join(" ")
    .toLowerCase();
}

export async function runList(
  positionals: string[],
  flags: Flags
): Promise<void> {
  const { catalog, source } = await loadCatalogFor(flags);
  const query = positionals.join(" ").trim().toLowerCase();
  const tokens = humanNormalize(query).split(" ").filter(Boolean);
  const allTools = [...catalog.tools].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" }) ||
    a.slug.localeCompare(b.slug)
  );
  const tools = tokens.length
    ? allTools.filter((tool) => {
        const haystack = searchText(tool);
        return tokens.every((token) => haystack.includes(token));
      })
    : allTools;

  if (hasFlag(flags, "json")) {
    console.log(
      JSON.stringify(
        {
          source,
          count: tools.length,
          tools: tools.map((tool) => ({
            slug: tool.slug,
            name: tool.name,
            category: tool.category,
            licenseType: tool.licenseType,
            minRamGb: tool.minRamGb,
            gpuRequired: tool.gpuRequired,
            githubStars: tool.githubStars,
            tagline: tool.tagline,
            installCommand: tool.installCommand,
            githubUrl: tool.githubUrl,
            websiteUrl: tool.websiteUrl,
          })),
        },
        null,
        2
      )
    );
    return;
  }

  if (tools.length === 0) {
    throw new Error(
      `No tools match "${query}". Run npx ossvault list to see all tools.`
    );
  }

  const interactive = Boolean(process.stdin.isTTY && process.stdout.isTTY);
  if (!interactive) {
    console.log(heading(`All open-source tools (${tools.length}, alphabetical)`));
    for (const tool of tools) {
      console.log(
        `  ${code(tool.slug.padEnd(28))} ${pc.bold(tool.name)} · ${label(
          tool.category
        )}`
      );
    }
    return;
  }

  p.intro(heading("OssVault tools"));
  console.log(
    `  ${label(
      `${tools.length} open-source tools, A-Z. Type to search, arrows to move, enter to select.`
    )}`
  );
  console.log("");

  const selected = await p.autocomplete<string>({
    message: "Select an open-source tool:",
    placeholder: "Type a name, slug or category...",
    maxItems: 12,
    options: tools.map((tool) => ({
      value: tool.slug,
      label: tool.name,
      hint: `${tool.slug} · ${tool.category} · ${tool.licenseType}`,
    })),
    filter: (search, option) => {
      const needles = humanNormalize(search).split(" ").filter(Boolean);
      if (needles.length === 0) return true;
      const tool = tools.find((item) => item.slug === option.value);
      const haystack = tool ? searchText(tool) : `${option.label} ${option.hint ?? ""}`.toLowerCase();
      return needles.every((needle) => haystack.includes(needle));
    },
  });

  if (p.isCancel(selected)) {
    p.cancel("Cancelled. Nothing selected.");
    return;
  }

  const tool = tools.find((item) => item.slug === selected);
  if (!tool) {
    throw new Error(`Tool "${String(selected)}" disappeared from the catalog.`);
  }

  console.log("");
  printToolDetails(tool, catalog);
  console.log("");

  if (!tool.dockerServiceSnippet) {
    console.log(
      `  ${label("This is a native app — install it directly with the command above. No stack files were written.")}`
    );
    p.outro(`Selected ${tool.name}.`);
    return;
  }

  const makeStack = await p.confirm({
    message: `Generate stack files with ${tool.name} in the current folder?`,
    initialValue: false,
  });
  if (p.isCancel(makeStack)) {
    p.cancel("Cancelled. No files were written.");
    return;
  }
  if (!makeStack) {
    p.outro(`Selected ${tool.name}. Run npx ossvault pull ${tool.slug} anytime.`);
    return;
  }

  const bundle = generateStackBundle([tool], { site: catalog.site });
  const wrote = await writeStackFiles(process.cwd(), bundle, {
    force: hasFlag(flags, "force"),
  });
  if (!wrote) return;

  printBundleSummary(bundle, [tool], process.cwd());

  if (hasFlag(flags, "up")) {
    const docker = await detectDocker();
    if (!docker.installed || !docker.compose || !docker.running) {
      console.log("");
      console.log(heading("Docker is not ready"));
      console.log(`  ${dockerText(docker)}`);
      printManualStart(bundle);
      return;
    }
    console.log("");
    console.log(heading("Starting stack"));
    const exitCode = await composeUp(process.cwd());
    if (exitCode !== 0) {
      console.log(errorText(`docker compose exited with code ${exitCode}.`));
      printManualStart(bundle);
      process.exitCode = 1;
      return;
    }
    console.log(successText("Stack started. Run `docker compose ps` to check services."));
  } else {
    printManualStart(bundle);
  }
}

export { errorMessage };
