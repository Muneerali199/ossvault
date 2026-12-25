#!/usr/bin/env node
import { readFileSync } from "node:fs";
import pc from "picocolors";
import { runCheck, runDown, runInit, runList, runPull, runStack, runSwap, runUp, type Flags } from "./commands.js";
import { runServe } from "./serve.js";
import { apiBaseUrl } from "./catalog.js";
import { errorMessage, errorText, heading, label } from "./format.js";

function readVersion(): string {
  try {
    const pkg = JSON.parse(
      readFileSync(new URL("../package.json", import.meta.url), "utf8")
    ) as { version?: string };
    return pkg.version ?? "1.0.0";
  } catch {
    return "1.0.0";
  }
}

function printHelp(): void {
  const sections: Array<[string, string[]]> = [
    [
      "Usage",
      [
        "npx ossvault check                  Detect RAM, CPU, OS and Docker; show tools that fit",
        "npx ossvault list                   Browse all open-source tools A-Z (searchable, selectable)",
        "npx ossvault up                     Start the last generated stack (starts Docker Desktop if needed)",
        "npx ossvault down                   Stop the running stack",
        "npx ossvault swap <paid-tool>       Free open-source swaps for a paid app (example: swap cursor)",
        "npx ossvault init                   Interactive stack builder -> docker-compose.yml + .env.example",
        "npx ossvault pull <slugs...>        Generate stack files for exact tool slugs",
        "npx ossvault stack <preset>         Generate and start a pre-wired preset (default: start containers)",
        "npx ossvault stack --list           Show available presets",
        "npx ossvault serve                  Start the Local Engine for 1-click Run on Localhost",
      ],
    ],
    [
      "Options",
      [
        "--offline          Use the cached catalog, no network",
        "--refresh          Re-download the catalog before running",
        "--force            Overwrite existing stack files without asking",
        "--up               Start containers after generating (pull/init)",
        "--no-up            Generate files only (stack)",
        "--paid <slugs>     init non-interactive paid app slugs, comma separated",
        "--json             check/list: print machine-readable JSON",
        "--port <port>      serve: Local Engine port (default 4545)",
        "--site <url>       serve: pairing site, https://ossvault.xyz or http://localhost:3000",
        "--no-open          serve: do not open the pairing page automatically",
        "-h, --help         Show this help",
        "-v, --version      Show the version",
      ],
    ],
    [
      "Examples",
      [
        "npx ossvault check",
        "npx ossvault list",
        "npx ossvault list ai",
        "npx ossvault swap cursor",
        "npx ossvault init",
        "npx ossvault pull continue-dev hoppscotch glitchtip",
        "npx ossvault stack ai-8gb",
        "npx ossvault stack fullstack --no-up",
        "npx ossvault init --paid cursor-pro,postman,linear --force",
        "npx ossvault serve",
      ],
    ],
  ];

  console.log(heading("ossvault") + label(" - kill the SaaS tax from your terminal"));
  console.log("");
  for (const [title, lines] of sections) {
    console.log(pc.bold(title));
    for (const line of lines) console.log(`  ${line}`);
    console.log("");
  }
  console.log(label(`Catalog: ${apiBaseUrl()}/api/cli/catalog`));
  console.log(label("Site: https://ossvault.xyz"));
}

function parseArgs(argv: string[]): {
  command?: string;
  positionals: string[];
  flags: Flags;
} {
  const flags: Flags = {};
  const positionals: string[] = [];
  const valueFlags = new Set(["paid", "port", "site"]);
  let command: string | undefined;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      flags.help = true;
      continue;
    }
    if (arg === "-v" || arg === "--version") {
      flags.version = true;
      continue;
    }
    if (arg.startsWith("--")) {
      const eq = arg.indexOf("=");
      const name = eq === -1 ? arg.slice(2) : arg.slice(2, eq);
      if (eq !== -1) {
        flags[name] = arg.slice(eq + 1);
      } else if (valueFlags.has(name)) {
        const next = argv[i + 1];
        if (next === undefined) {
          throw new Error(`Option --${name} needs a value.`);
        }
        flags[name] = next;
        i += 1;
      } else {
        flags[name] = true;
      }
      continue;
    }
    if (arg.startsWith("-")) {
      throw new Error(`Unknown option "${arg}". Run npx ossvault --help.`);
    }
    if (!command) command = arg;
    else positionals.push(arg);
  }

  return { command, positionals, flags };
}

async function main(): Promise<void> {
  const parsed = parseArgs(process.argv.slice(2));

  if (parsed.flags.version) {
    console.log(readVersion());
    return;
  }
  if (parsed.flags.help || !parsed.command || parsed.command === "help") {
    printHelp();
    return;
  }

  switch (parsed.command) {
    case "check":
      await runCheck(parsed.flags);
      break;
    case "up":
    case "start":
      await runUp();
      break;
    case "down":
    case "stop":
      await runDown();
      break;
    case "list":
    case "ls":
    case "browse":
      await runList(parsed.positionals, parsed.flags);
      break;
    case "swap":
      await runSwap(parsed.positionals, parsed.flags);
      break;
    case "init":
      await runInit(parsed.flags);
      break;
    case "pull":
      await runPull(parsed.positionals, parsed.flags);
      break;
    case "stack":
      await runStack(parsed.positionals, parsed.flags);
      break;
    case "serve":
      await runServe(parsed.flags);
      break;
    default:
      throw new Error(
        `Unknown command "${parsed.command}". Run npx ossvault --help.`
      );
  }
}

main().catch((err: unknown) => {
  console.error(errorText(`Error: ${errorMessage(err)}`));
  process.exit(1);
});
