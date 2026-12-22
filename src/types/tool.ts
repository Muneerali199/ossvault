export type ToolCategory =
  | "AI"
  | "Agents & Code"
  | "DevTools"
  | "Database"
  | "Cloud"
  | "Monitoring"
  | "CI/CD & Git"
  | "Security & VPN"
  | "Automation"
  | "Testing"
  | "Analytics"
  | "Productivity"
  | "CMS & Docs"
  | "Email & Comms"
  | "Video & Audio"
  | "Design & 3D"
  | "Commerce & Billing"
  | "Backup & Sync"
  | "Daily Life";

export type LicenseTier = "true-oss" | "copyleft" | "source-available";

export type HardwareProfile = "8gb" | "16gb" | "gpu";

export interface PaidSaasTool {
  slug: string;
  name: string;
  category: ToolCategory;
  monthlyCostInr: number;
  monthlyCostUsd: number;
  featuredInHero: boolean;
  defaultSwapSlug: string;
  shortDesc: string;
}

export interface OssTool {
  slug: string;
  name: string;
  tagline: string;
  category: ToolCategory;
  replacesSlugs: string[];
  replacesDisplay: string;
  estimatedSavingsInr: number;

  // Honesty & Ecosystem Metadata
  githubUrl: string;
  websiteUrl: string;
  githubStars: number;
  openIssues: number;
  lastCommitAt: string; // ISO date
  licenseType: string;
  licenseTier: LicenseTier;
  licenseNote: string;
  isChinaOss: boolean;
  originRegion: string;
  chinaVaultNote?: string;

  // Hardware Match ("Can My Laptop Run It?")
  minRamGb: 4 | 8 | 16 | 32;
  storageGb: number;
  gpuRequired: boolean;
  macSiliconNative: boolean;
  hardwareLabel: string;
  testedHardware: string[];
  selfHostCostNote: string;

  // Setup & 1-Click Export
  installCommand: string;
  englishSetupSteps: string[];
  dockerServiceName?: string;
  dockerServiceSnippet?: string;
  dockerEnvExample?: string;
  dockerPort?: number;
}

export interface CloneBounty {
  id: string;
  paidToolName: string;
  category: ToolCategory;
  monthlyCostInr: number;
  reason: string;
  requestedBy: string;
  maxRamPreference: 4 | 8 | 16 | 32;
  status: "open" | "researching" | "shipped";
  votes: number;
  matchedToolSlug?: string;
  createdAt: string;
}

export type DirectoryFilter =
  | "all"
  | "china-oss"
  | "true-oss"
  | "copyleft"
  | "source-available"
  | ToolCategory;
