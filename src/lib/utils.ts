import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { HardwareProfile, LicenseTier, OssTool } from "@/types/tool";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats numbers using Indian numbering style: 122400 -> ₹1,22,400 */
export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/** Compact GitHub stars: 56200 -> 56.2k */
export function formatStars(stars: number): string {
  if (stars >= 1000) {
    return `${(stars / 1000).toFixed(stars >= 10000 ? 1 : 1).replace(/\.0$/, "")}k`;
  }
  return String(stars);
}

/** Relative recency label for last commit honesty check */
export function formatCommitAge(isoDate: string): { label: string; isStale: boolean } {
  const then = new Date(isoDate).getTime();
  const now = new Date("2026-12-21T12:00:00Z").getTime();
  const days = Math.max(0, Math.floor((now - then) / 86_400_000));
  if (days <= 1) return { label: "Active today", isStale: false };
  if (days < 30) return { label: `${days}d ago`, isStale: false };
  const months = Math.floor(days / 30);
  if (months < 6) return { label: `${months}mo ago`, isStale: false };
  return { label: `${months}mo ago`, isStale: true };
}

/** Hardware compatibility engine */
export function matchesHardware(tool: OssTool, profile: HardwareProfile): boolean {
  if (profile === "gpu") return true;
  if (profile === "16gb") {
    return !tool.gpuRequired && tool.minRamGb <= 16;
  }
  // 8GB RAM / No GPU profile
  return !tool.gpuRequired && tool.minRamGb <= 8;
}

export function getHardwareStatus(
  tool: OssTool,
  profile: HardwareProfile
): { ok: boolean; reason: string } {
  if (matchesHardware(tool, profile)) {
    return {
      ok: true,
      reason:
        tool.minRamGb <= 4
          ? "Lightweight — runs smoothly on budget laptops & 4GB VPS"
          : `Verified on ${profile === "8gb" ? "8GB RAM" : profile === "16gb" ? "16GB M-Series" : "GPU"} rigs`,
    };
  }
  if (tool.gpuRequired) {
    return {
      ok: false,
      reason: "Needs dedicated GPU (VRAM) for acceptable speed",
    };
  }
  return {
    ok: false,
    reason: `Needs ${tool.minRamGb}GB+ RAM — may swap/crash on ${profile === "8gb" ? "8GB" : "16GB"}`,
  };
}

export function getLicenseMeta(tier: LicenseTier): {
  shortLabel: string;
  fullLabel: string;
  badgeClass: string;
  dotColor: string;
  summary: string;
} {
  switch (tier) {
    case "true-oss":
      return {
        shortLabel: "TRUE OSS",
        fullLabel: "True Open Source",
        badgeClass: "border-[#FACC15]/40 bg-[#FACC15]/10 text-[#FACC15]",
        dotColor: "#FACC15",
        summary: "Permissive commercial license. Fork, ship, monetize freely.",
      };
    case "copyleft":
      return {
        shortLabel: "COPYLEFT",
        fullLabel: "Strong Copyleft",
        badgeClass: "border-[#EF4444]/40 bg-[#EF4444]/10 text-[#F87171]",
        dotColor: "#EF4444",
        summary: "Modifications distributed over network may require open-sourcing your code.",
      };
    case "source-available":
      return {
        shortLabel: "SRC-AVAIL",
        fullLabel: "Source-Available",
        badgeClass: "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#FBBF24]",
        dotColor: "#F59E0B",
        summary: "Free for internal/student use, restricted for reselling as a hosted SaaS.",
      };
  }
}

export function getGithubRepoPath(url: string): string {
  const m = url.match(/github\.com\/([^/]+\/[^/#?]+)/i);
  return m ? m[1] : url;
}
