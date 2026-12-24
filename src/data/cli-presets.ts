export interface CliPreset {
  slug: string;
  name: string;
  description: string;
  toolSlugs: string[];
  maxRamGb?: number;
}

export const CLI_PRESETS: CliPreset[] = [
  {
    slug: "ai-8gb",
    name: "AI Starter (8GB)",
    description: "Local LLM chat + vector memory that fits an 8GB laptop.",
    toolSlugs: ["ollama", "qdrant", "open-notebook"],
    maxRamGb: 8,
  },
  {
    slug: "fullstack",
    name: "Full-Stack Dev",
    description: "API testing, backend, error tracking and git hosting in one stack.",
    toolSlugs: ["hoppscotch", "pocketbase", "glitchtip", "gitea"],
  },
  {
    slug: "automation",
    name: "Automation Lab",
    description: "Workflow automation and uptime monitoring for side projects.",
    toolSlugs: ["n8n", "activepieces", "uptime-kuma"],
  },
  {
    slug: "selfhost-core",
    name: "Self-Host Core",
    description: "Homepage, status page, passwords and privacy analytics.",
    toolSlugs: ["homepage", "uptime-kuma", "vaultwarden", "umami"],
  },
  {
    slug: "student-8gb",
    name: "Student Life (8GB)",
    description: "Budgeting, subscriptions, notes and PDF tools for college.",
    toolSlugs: ["actual-budget", "wallos", "memos", "stirling-pdf"],
    maxRamGb: 8,
  },
];
