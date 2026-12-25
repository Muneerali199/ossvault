import { spawn } from "node:child_process";
import { dockerEnv } from "./docker-env.js";

function runCompose(args: string[], cwd: string): Promise<number> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (code: number) => {
      if (settled) return;
      settled = true;
      resolve(code);
    };

    const child = spawn("docker", ["compose", ...args], {
      cwd,
      stdio: "inherit",
      windowsHide: true,
      env: dockerEnv(),
    });
    child.on("error", () => finish(1));
    child.on("close", (code) => finish(code ?? 1));
  });
}

export function composeUp(cwd: string): Promise<number> {
  return runCompose(["up", "-d"], cwd);
}

export function composeDown(cwd: string): Promise<number> {
  return runCompose(["down"], cwd);
}

export interface ComposeContainer {
  Name: string;
  Service: string;
  State: string;
  Health?: string;
  ExitCode?: number;
}

export async function composeStatus(cwd: string): Promise<ComposeContainer[]> {
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  try {
    const { stdout } = await promisify(execFile)(
      "docker",
      ["compose", "ps", "-a", "--format", "json"],
      { cwd, timeout: 10000, windowsHide: true, env: dockerEnv() }
    );
    const rows: ComposeContainer[] = [];
    for (const line of stdout.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed.startsWith("{")) continue;
      try {
        const row = JSON.parse(trimmed) as ComposeContainer;
        if (row.Name) rows.push(row);
      } catch {
        // Ignore malformed lines.
      }
    }
    return rows;
  } catch {
    return [];
  }
}
