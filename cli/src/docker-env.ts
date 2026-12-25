import {
  chmodSync,
  existsSync,
  mkdirSync,
  readFileSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { delimiter, join } from "node:path";

let cached: NodeJS.ProcessEnv | null = null;

function ensureLink(source: string, target: string): boolean {
  if (!existsSync(source)) return false;
  if (existsSync(target)) return true;
  try {
    symlinkSync(source, target, process.platform === "win32" ? "junction" : "dir");
    return true;
  } catch {
    return false;
  }
}

function ensureCredentialHelper(dir: string, binDir: string): boolean {
  try {
    mkdirSync(binDir, { recursive: true });
    const helperScript = join(binDir, "cred-helper.cjs");
    writeFileSync(
      helperScript,
      [
        "#!/usr/bin/env node",
        'const cmd = process.argv[2] || "";',
        'if (cmd === "get") {',
        '  let input = "";',
        '  process.stdin.setEncoding("utf8");',
        '  process.stdin.on("data", (chunk) => { input += chunk; });',
        '  process.stdin.on("end", () => {',
        '    process.stdout.write(JSON.stringify({ ServerURL: input.trim(), Username: "", Secret: "" }) + "\\n");',
        "  });",
        '} else if (cmd === "list") {',
        '  process.stdout.write("{}\\n");',
        "} else {",
        "  process.exit(0);",
        "}",
        "",
      ].join("\n"),
      "utf8"
    );

    if (process.platform === "win32") {
      const cmdPath = join(binDir, "docker-credential-ossvault.cmd");
      writeFileSync(
        cmdPath,
        `@echo off\r\n"${process.execPath}" "${helperScript}" %*\r\n`,
        "utf8"
      );
    } else {
      const wrapper = join(binDir, "docker-credential-ossvault");
      writeFileSync(
        wrapper,
        `#!/bin/sh\nexec "${process.execPath}" "${helperScript}" "$@"\n`,
        "utf8"
      );
      try {
        chmodSync(wrapper, 0o755);
      } catch {
        // Ignore chmod failures; executable bit may already be set.
      }
    }
    return existsSync(dir);
  } catch {
    return false;
  }
}

/**
 * Docker CLI/Compose calls credsStore helpers (osxkeychain on macOS) even when
 * no login is present, which can pop up a system password dialog for public
 * pulls. Point OssVault's Docker commands at a clean config whose credsStore
 * is a tiny local helper that returns empty (anonymous) credentials. The
 * user's CLI plugins and active context are linked in so compose keeps working.
 */
export function dockerEnv(): NodeJS.ProcessEnv {
  if (cached) return cached;
  try {
    const originalDir =
      process.env.DOCKER_CONFIG?.trim() || join(homedir(), ".docker");
    const dir = join(homedir(), ".ossvault", "docker-config");
    const binDir = join(dir, "bin");
    mkdirSync(dir, { recursive: true });

    ensureLink(join(originalDir, "cli-plugins"), join(dir, "cli-plugins"));
    const contextsLinked = ensureLink(
      join(originalDir, "contexts"),
      join(dir, "contexts")
    );
    const helperReady = ensureCredentialHelper(dir, binDir);

    const config: Record<string, unknown> = { auths: {} };
    if (helperReady) config.credsStore = "ossvault";
    if (contextsLinked) {
      try {
        const original = JSON.parse(
          readFileSync(join(originalDir, "config.json"), "utf8")
        ) as { currentContext?: unknown };
        if (
          typeof original.currentContext === "string" &&
          original.currentContext &&
          original.currentContext !== "default"
        ) {
          config.currentContext = original.currentContext;
        }
      } catch {
        // Keep the default Docker endpoint.
      }
    }
    writeFileSync(join(dir, "config.json"), JSON.stringify(config), {
      encoding: "utf8",
      mode: 0o600,
    });
    const basePath = process.env.PATH ?? process.env.Path ?? "";
    const pathKey = process.env.Path !== undefined && process.env.PATH === undefined ? "Path" : "PATH";
    cached = {
      ...process.env,
      DOCKER_CONFIG: dir,
      [pathKey]: `${binDir}${delimiter}${basePath}`,
    };
  } catch {
    cached = process.env;
  }
  return cached;
}
