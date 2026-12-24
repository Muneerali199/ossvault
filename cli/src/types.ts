export interface CliTool {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  replacesSlugs: string[];
  replacesDisplay: string;
  estimatedSavingsInr: number;
  githubUrl: string;
  websiteUrl: string;
  githubStars: number;
  licenseType: string;
  licenseTier: string;
  licenseNote: string;
  isChinaOss: boolean;
  minRamGb: number;
  storageGb: number;
  gpuRequired: boolean;
  hardwareLabel: string;
  installCommand: string;
  dockerServiceName?: string;
  dockerServiceSnippet?: string;
  dockerEnvExample?: string;
  dockerPort?: number;
}

export interface CliPaid {
  slug: string;
  name: string;
  category: string;
  monthlyCostInr: number;
  monthlyCostUsd: number;
  shortDesc: string;
  defaultSwap: string;
  alternatives: string[];
}

export interface CliPreset {
  slug: string;
  name: string;
  description: string;
  toolSlugs: string[];
  maxRamGb?: number;
}

export interface CliCatalog {
  schemaVersion: number;
  generatedAt: string;
  site: string;
  stats: {
    tools: number;
    paidTools: number;
    presets: number;
  };
  presets: CliPreset[];
  paid: CliPaid[];
  tools: CliTool[];
}

export interface GeneratedBundle {
  dockerCompose: string;
  envExample: string;
  readme: string;
  includedCount: number;
  skippedCliOnly: CliTool[];
  totalRamGb: number;
  annualSavingsInr: number;
}
