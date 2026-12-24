import { spawn } from "node:child_process";

export function composeUp(cwd: string): Promise<number> {
  return new Promise((resolve) => {
    let settled = false;
    const finish = (code: number) => {
      if (settled) return;
      settled = true;
      resolve(code);
    };

    const child = spawn("docker", ["compose", "up", "-d"], {
      cwd,
      stdio: "inherit",
      windowsHide: true,
    });
    child.on("error", () => finish(1));
    child.on("close", (code) => finish(code ?? 1));
  });
}
