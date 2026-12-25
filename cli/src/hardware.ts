import { readFileSync } from "node:fs";
import os from "node:os";
import { execFile, execFileSync } from "node:child_process";
import { promisify } from "node:util";
import { dockerEnv } from "./docker-env.js";

const execFileAsync = promisify(execFile);

export interface HardwareInfo {
  platform: string;
  osLabel: string;
  osRelease: string;
  arch: string;
  cpuModel: string;
  cpuCores: number;
  totalRamBytes: number;
  freeRamBytes: number;
  totalRamGb: number;
  freeRamGb: number;
}

export interface DockerInfo {
  installed: boolean;
  version?: string;
  compose: boolean;
  composeVersion?: string;
  running: boolean;
}

function osLabel(platform: string): string {
  switch (platform) {
    case "darwin":
      return "macOS";
    case "win32":
      return "Windows";
    case "linux":
      return "Linux";
    default:
      return platform;
  }
}

function readFreeMemBytes(): number {
  if (process.platform === "linux") {
    try {
      const meminfo = readFileSync("/proc/meminfo", "utf8");
      const match = meminfo.match(/^MemAvailable:\s+(\d+)\s+kB/m);
      if (match) return Number(match[1]) * 1024;
    } catch {
      // Fall back to os.freemem().
    }
  }
  if (process.platform === "darwin") {
    try {
      const vmStat = execFileSync("vm_stat", { encoding: "utf8", timeout: 3000 });
      const pageSize = Number(vmStat.match(/page size of (\d+) bytes/)?.[1] ?? 4096);
      const pages = (name: string) => {
        const match = vmStat.match(new RegExp(`^${name}:\\s+(\\d+)\\.`, "m"));
        return match ? Number(match[1]) : 0;
      };
      const availablePages =
        pages("Pages free") + pages("Pages inactive") + pages("Pages speculative");
      if (availablePages > 0) return availablePages * pageSize;
    } catch {
      // Fall back to os.freemem().
    }
  }
  return os.freemem();
}

export function detectHardware(): HardwareInfo {
  const totalRamBytes = os.totalmem();
  const freeRamBytes = readFreeMemBytes();
  const cpus = os.cpus();
  const totalRamGb = Math.round((totalRamBytes / 1024 ** 3) * 10) / 10;
  const freeRamGb = Math.round((freeRamBytes / 1024 ** 3) * 10) / 10;

  return {
    platform: os.platform(),
    osLabel: osLabel(os.platform()),
    osRelease: os.release(),
    arch: os.arch(),
    cpuModel: cpus[0]?.model?.trim() ?? "Unknown CPU",
    cpuCores: cpus.length,
    totalRamBytes,
    freeRamBytes,
    totalRamGb,
    freeRamGb,
  };
}

async function run(
  command: string,
  args: string[]
): Promise<{ ok: boolean; stdout: string }> {
  try {
    const { stdout } = await execFileAsync(command, args, {
      timeout: 5000,
      windowsHide: true,
      env: dockerEnv(),
    });
    return { ok: true, stdout: stdout.trim() };
  } catch {
    return { ok: false, stdout: "" };
  }
}

export async function detectDocker(): Promise<DockerInfo> {
  const version = await run("docker", ["--version"]);
  if (!version.ok) {
    return { installed: false, compose: false, running: false };
  }

  const compose = await run("docker", ["compose", "version"]);
  const info = await run("docker", ["info", "--format", "{{.ServerVersion}}"]);

  return {
    installed: true,
    version: version.stdout.replace(/^Docker version\s+/i, "").split(",")[0],
    compose: compose.ok,
    composeVersion: compose.ok
      ? compose.stdout.replace(/^Docker Compose version\s+/i, "")
      : undefined,
    running: info.ok,
  };
}

export function toolsThatFit<T extends { minRamGb: number; gpuRequired: boolean }>(
  tools: T[],
  totalRamGb: number
): T[] {
  const ramLimit = Math.max(4, Math.ceil(totalRamGb));
  return tools.filter((t) => !t.gpuRequired && t.minRamGb <= ramLimit);
}
