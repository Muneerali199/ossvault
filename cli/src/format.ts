import pc from "picocolors";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatInr(value: number): string {
  return `₹${inr.format(value)}`;
}

export function formatStars(stars: number): string {
  if (stars >= 1000) {
    return `${(stars / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(stars);
}

export function formatGb(bytes: number): string {
  return (bytes / 1024 ** 3).toFixed(1);
}

export function heading(text: string): string {
  return pc.bold(pc.yellow(text));
}

export function label(text: string): string {
  return pc.dim(text);
}

export function errorText(text: string): string {
  return pc.red(text);
}

export function successText(text: string): string {
  return pc.green(text);
}

export function code(text: string): string {
  return pc.cyan(text);
}

export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
