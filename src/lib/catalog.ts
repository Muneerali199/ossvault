import {
  ALL_CATEGORIES,
  ALL_OSS_TOOLS,
  ALL_PAID_SAAS,
  CHINA_VAULT_COUNT,
  EIGHT_GB_OK_COUNT,
  TRUE_OSS_COUNT,
  getAlternativesForPaid,
  getDefaultSwapForPaid,
  getOssBySlug,
} from "@/data/tools";
import type {
  LicenseTier,
  OssTool,
  PaidSaasTool,
  ToolCategory,
} from "@/types/tool";
import { formatInr, formatStars } from "@/lib/utils";

export interface Faq {
  question: string;
  answer: string;
}

export function categoryToSlug(category: ToolCategory | string): string {
  return category
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCategoryBySlug(slug: string): ToolCategory | undefined {
  return ALL_CATEGORIES.find((category) => categoryToSlug(category) === slug);
}

export function toolPath(slug: string): string {
  return `/tools/${slug}`;
}

export function alternativePath(slug: string): string {
  return `/alternatives/${slug}`;
}

export function categoryPath(category: ToolCategory | string): string {
  return `/categories/${categoryToSlug(category)}`;
}

const CATEGORY_LABELS: Record<ToolCategory, string> = {
  AI: "AI tools",
  "Agents & Code": "AI agents & coding tools",
  DevTools: "developer tools",
  Database: "database tools",
  Cloud: "cloud & hosting tools",
  Monitoring: "monitoring & observability tools",
  "CI/CD & Git": "CI/CD & Git tools",
  "Security & VPN": "security & VPN tools",
  Automation: "automation tools",
  Testing: "testing tools",
  Analytics: "analytics & BI tools",
  Productivity: "productivity & office tools",
  "CMS & Docs": "CMS & documentation tools",
  "Email & Comms": "email & communications tools",
  "Video & Audio": "video & audio tools",
  "Design & 3D": "design & 3D tools",
  "Commerce & Billing": "commerce & billing tools",
  "Backup & Sync": "backup & sync tools",
  "Daily Life": "daily-life & self-hosted apps",
};

export function categoryLabel(category: ToolCategory): string {
  return CATEGORY_LABELS[category];
}

export function getPaidBySlug(slug: string): PaidSaasTool | undefined {
  return ALL_PAID_SAAS.find((paid) => paid.slug === slug);
}

export function getToolsByCategory(category: ToolCategory): OssTool[] {
  return ALL_OSS_TOOLS.filter((tool) => tool.category === category).sort(
    (a, b) => b.githubStars - a.githubStars || a.name.localeCompare(b.name)
  );
}

export function getPaidByCategory(category: ToolCategory): PaidSaasTool[] {
  return ALL_PAID_SAAS.filter((paid) => paid.category === category).sort(
    (a, b) => b.monthlyCostInr - a.monthlyCostInr || a.name.localeCompare(b.name)
  );
}

export function getPaidForTool(tool: OssTool): PaidSaasTool[] {
  return tool.replacesSlugs
    .map((slug) => getPaidBySlug(slug))
    .filter((paid): paid is PaidSaasTool => Boolean(paid));
}

export function getPrimarySwap(paid: PaidSaasTool): OssTool | undefined {
  const defaultSwap = getDefaultSwapForPaid(paid);
  if (defaultSwap) return defaultSwap;
  return getAlternativesForPaid(paid.slug)[0];
}

export function getOrderedAlternatives(paid: PaidSaasTool): OssTool[] {
  const alternatives = getAlternativesForPaid(paid.slug);
  const defaultSwap = getOssBySlug(paid.defaultSwapSlug);
  if (!defaultSwap || !alternatives.some((tool) => tool.slug === defaultSwap.slug)) {
    return [...alternatives].sort(
      (a, b) => b.githubStars - a.githubStars || a.name.localeCompare(b.name)
    );
  }
  return [
    defaultSwap,
    ...alternatives
      .filter((tool) => tool.slug !== defaultSwap.slug)
      .sort(
        (a, b) => b.githubStars - a.githubStars || a.name.localeCompare(b.name)
      ),
  ];
}

export function getRelatedTools(tool: OssTool, limit = 6): OssTool[] {
  const sharedCount = (candidate: OssTool) =>
    candidate.replacesSlugs.filter((slug) => tool.replacesSlugs.includes(slug))
      .length;

  return ALL_OSS_TOOLS.filter((candidate) => candidate.slug !== tool.slug)
    .sort((a, b) => {
      const sharedDiff = sharedCount(b) - sharedCount(a);
      if (sharedDiff !== 0) return sharedDiff;
      const sameCategoryDiff =
        Number(b.category === tool.category) - Number(a.category === tool.category);
      if (sameCategoryDiff !== 0) return sameCategoryDiff;
      return b.githubStars - a.githubStars || a.name.localeCompare(b.name);
    })
    .slice(0, limit);
}

export const CATALOG_STATS = {
  tools: ALL_OSS_TOOLS.length,
  paidTools: ALL_PAID_SAAS.length,
  categories: ALL_CATEGORIES.length,
  dockerSnippets: ALL_OSS_TOOLS.filter((tool) => Boolean(tool.dockerServiceSnippet))
    .length,
  trueOss: TRUE_OSS_COUNT,
  eightGbReady: EIGHT_GB_OK_COUNT,
  chinaOss: CHINA_VAULT_COUNT,
};

export const CATEGORY_COPY: Record<ToolCategory, string> = {
  AI: "Run local LLMs, chat UIs, RAG pipelines, image and voice models on your own hardware. These open-source AI tools replace paid API credits and subscriptions like ChatGPT Plus, Claude Pro, OpenAI API, Midjourney, ElevenLabs and Perplexity Pro.",
  "Agents & Code":
    "Open-source coding agents, editor assistants and autonomous software engineers that work with local models or free API tiers. Free alternatives to Cursor Pro, GitHub Copilot and JetBrains All Products.",
  DevTools:
    "API clients, local dev environments, terminal tools and utilities that replace paid developer subscriptions such as Postman, Jira, Docker Desktop, Ngrok Pro, Retool, MATLAB and Replit.",
  Database:
    "Self-hosted SQL, NoSQL, vector, time-series and backend-as-a-service databases that replace managed plans like Firebase, Pinecone Pro, Airtable Team and Redis Cloud.",
  Cloud:
    "Self-hostable PaaS, deployment, tunneling and storage tools that replace paid hosting plans like Vercel Pro and Heroku.",
  Monitoring:
    "Metrics, logs, uptime checks, session replay and error tracking you can run yourself instead of per-seat observability bills like Datadog APM and Sentry.",
  "CI/CD & Git":
    "Open-source Git servers, CI runners, package registries and code quality tools that replace paid DevOps plans like GitHub Team.",
  "Security & VPN":
    "Password managers, VPNs, DNS filters, secrets scanners and security tooling that replace paid privacy subscriptions like 1Password, NordVPN, Burp Suite Pro and NextDNS.",
  Automation:
    "Workflow automation, browser bots, schedulers and scraping tools that replace paid automation plans like Zapier and Make.",
  Testing:
    "End-to-end testing, load testing, visual regression and API testing tools that replace paid QA services like BrowserStack, BlazeMeter and Playwright AI Test.",
  Analytics:
    "Privacy-friendly web analytics, product analytics and BI tools that replace paid plans like Google Analytics 360, Mixpanel, Tableau and Microsoft Power BI.",
  Productivity:
    "Notes, docs, wikis, project management, whiteboards, forms, PDF and office tools that replace paid workspace subscriptions like Notion Plus, Linear, Slack Pro, Microsoft 365 and Google Workspace.",
  "CMS & Docs":
    "Headless CMSs, documentation engines, blog platforms and knowledge bases you can self-host instead of paying for Webflow, Squarespace, Confluence, GitBook or Sanity.",
  "Email & Comms":
    "Email marketing, transactional email, chat, support desks and community platforms that replace paid communication tools like Mailchimp, HubSpot, Zendesk, Intercom, SendGrid and Slack Pro.",
  "Video & Audio":
    "Video editing, transcoding, streaming, screen recording, podcasting and audio tools that run locally or self-hosted instead of paying for Loom Pro, Adobe Premiere Pro, After Effects, Descript, CapCut Pro or Plex Pass.",
  "Design & 3D":
    "Graphic design, vector editing, photo retouching, UI design, CAD and 3D modelling tools that replace paid subscriptions like Figma Pro, Canva Pro, Adobe Photoshop, Illustrator, Lightroom, Maya, Sketch and Unity Pro.",
  "Commerce & Billing":
    "Open-source storefronts, subscriptions, invoicing and payments tools that replace paid commerce and accounting plans like Shopify, Stripe Billing, QuickBooks and FreshBooks.",
  "Backup & Sync":
    "File sync, backup, deduplication and transfer tools that replace paid cloud backup and sync subscriptions like Dropbox Plus, Google One, Backblaze Personal and WeTransfer.",
  "Daily Life":
    "Self-hosted apps for recipes, budgeting, home automation, photos, media, health, reading and privacy — free alternatives to everyday consumer subscriptions.",
};

export function licenseTierLabel(tier: LicenseTier): string {
  switch (tier) {
    case "true-oss":
      return "True open source (permissive)";
    case "copyleft":
      return "Copyleft open source";
    case "source-available":
      return "Source-available (free to self-host)";
  }
}

export function licenseTierShort(tier: LicenseTier): string {
  switch (tier) {
    case "true-oss":
      return "True OSS";
    case "copyleft":
      return "Copyleft";
    case "source-available":
      return "Source-available";
  }
}

export function formatIsoDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function toolHardwareSummary(tool: OssTool): string {
  if (tool.gpuRequired) {
    return `Needs ${tool.minRamGb}GB+ RAM and a dedicated GPU`;
  }
  if (tool.minRamGb <= 8) {
    return `Runs on 8GB RAM (minimum ${tool.minRamGb}GB)`;
  }
  return `Needs ${tool.minRamGb}GB+ RAM`;
}

export function getToolFaqs(tool: OssTool): Faq[] {
  const faqs: Faq[] = [];

  if (tool.licenseTier === "source-available") {
    faqs.push({
      question: `Is ${tool.name} free and open source?`,
      answer: `${tool.name} is free to self-host under the ${tool.licenseType} license, which OssVault classifies as source-available rather than OSI-approved open source. ${tool.licenseNote}`,
    });
  } else if (tool.licenseTier === "copyleft") {
    faqs.push({
      question: `Is ${tool.name} free and open source?`,
      answer: `Yes. ${tool.name} is free and open source under the ${tool.licenseType} license (copyleft). ${tool.licenseNote}`,
    });
  } else {
    faqs.push({
      question: `Is ${tool.name} free and open source?`,
      answer: `Yes. ${tool.name} is free and open source under the ${tool.licenseType} license (True OSS tier). ${tool.licenseNote}`,
    });
  }

  const paidTools = getPaidForTool(tool);
  if (paidTools.length > 0) {
    faqs.push({
      question: `What paid tool does ${tool.name} replace?`,
      answer: `${tool.name} is a free alternative to ${tool.replacesDisplay}. OssVault maps it to ${paidTools
        .map((paid) => `${paid.name} (about ${formatInr(paid.monthlyCostInr)}/month)`)
        .join(", ")}.`,
    });
  } else {
    faqs.push({
      question: `What paid tool does ${tool.name} replace?`,
      answer: `${tool.name} is a self-hosted ${tool.category} tool whose closest paid equivalents are: ${tool.replacesDisplay}.`,
    });
  }

  if (!tool.gpuRequired && tool.minRamGb <= 8) {
    faqs.push({
      question: `Can ${tool.name} run on a laptop with 8GB RAM?`,
      answer: `Yes. ${tool.name} requires at least ${tool.minRamGb}GB RAM and no dedicated GPU. OssVault's hardware label is "${tool.hardwareLabel}", and it has been tested on ${tool.testedHardware.join(", ")}.`,
    });
  } else {
    faqs.push({
      question: `Can ${tool.name} run on a laptop with 8GB RAM?`,
      answer: `Not comfortably. ${tool.name} requires at least ${tool.minRamGb}GB RAM${tool.gpuRequired ? " and a dedicated GPU" : ""}. OssVault's hardware label is "${tool.hardwareLabel}", and it has been tested on ${tool.testedHardware.join(", ")}.`,
    });
  }

  if (tool.estimatedSavingsInr > 0) {
    faqs.push({
      question: `How much can I save by switching to ${tool.name}?`,
      answer: `OssVault estimates savings of about ${formatInr(tool.estimatedSavingsInr)} per month (${formatInr(tool.estimatedSavingsInr * 12)} per year) compared with ${tool.replacesDisplay}. Self-hosting cost note: ${tool.selfHostCostNote}`,
    });
  }

  return faqs;
}

export function getPaidFaqs(paid: PaidSaasTool, alternatives: OssTool[]): Faq[] {
  const primary = alternatives[0] ?? getPrimarySwap(paid);
  const count = alternatives.length;
  const eightGbReady = alternatives.filter(
    (tool) => !tool.gpuRequired && tool.minRamGb <= 8
  );
  const annualInr = paid.monthlyCostInr * 12;
  const annualUsd = paid.monthlyCostUsd * 12;

  const faqs: Faq[] = [];

  if (primary) {
    faqs.push({
      question: `Is there a free open-source alternative to ${paid.name}?`,
      answer: `Yes. OssVault lists ${count} free ${count === 1 ? "alternative" : "alternatives"} to ${paid.name}. The top pick is ${primary.name}: ${primary.tagline} It is licensed under ${primary.licenseType} (${licenseTierShort(primary.licenseTier)}) and can replace about ${formatInr(paid.monthlyCostInr)}/month (${formatInr(annualInr)}/year) of ${paid.name} spend.`,
    });
    faqs.push({
      question: `What is the best open-source replacement for ${paid.name}?`,
      answer: `${primary.name} is OssVault's default recommendation for ${paid.name}. It is a ${primary.category} tool with ${formatStars(primary.githubStars)} GitHub stars, ${toolHardwareSummary(primary).toLowerCase()}, and the setup command: ${primary.installCommand}. View the full specs and setup steps at ${toolPath(primary.slug)}.`,
    });
  }

  if (eightGbReady.length > 0) {
    faqs.push({
      question: `Can I run a ${paid.name} alternative on 8GB RAM?`,
      answer: `Yes. ${eightGbReady.length} of the ${count} listed alternatives work on an 8GB RAM laptop without a GPU, including ${eightGbReady
        .slice(0, 5)
        .map((tool) => tool.name)
        .join(", ")}.`,
    });
  } else {
    faqs.push({
      question: `Can I run a ${paid.name} alternative on 8GB RAM?`,
      answer: `None of the ${count} listed alternatives fits the 8GB RAM / no-GPU profile. Check the hardware requirement on each tool page or use a 16GB+ machine or GPU host.`,
    });
  }

  faqs.push({
    question: `How much does ${paid.name} cost compared with a free alternative?`,
    answer: `${paid.name} is listed on OssVault at about ${formatInr(paid.monthlyCostInr)} per month ($${paid.monthlyCostUsd}/month), or roughly ${formatInr(annualInr)} per year ($${annualUsd}/year). Self-hosting an open-source alternative removes the software licence fee; you still pay for your own hardware, electricity or VPS if you host it remotely.`,
  });

  return faqs;
}

export const HOME_FAQS: Faq[] = [
  {
    question: "What is OssVault?",
    answer:
      "OssVault is a free, license-aware directory of 309 verified open-source tools that can replace 103 paid SaaS apps. Every listing includes its real licence tier (True OSS, copyleft or source-available), minimum RAM, GPU requirement, GitHub repo, setup steps and a Docker Compose snippet where available.",
  },
  {
    question: "Is OssVault free to use?",
    answer:
      "Yes. OssVault is free forever, requires no account and has no paywall. You can browse all 309 tools, compare paid alternatives, check hardware compatibility and export a docker-compose.yml at zero cost.",
  },
  {
    question: "How many open-source tools and alternatives does OssVault list?",
    answer: `OssVault currently lists ${CATALOG_STATS.tools} open-source tools across ${CATALOG_STATS.categories} categories, ${CATALOG_STATS.dockerSnippets} ready Docker Compose snippets and ${CATALOG_STATS.paidTools} paid SaaS apps with at least one free alternative. ${CATALOG_STATS.eightGbReady} tools fit an 8GB RAM laptop with no dedicated GPU.`,
  },
  {
    question: "How do I find an open-source alternative to a paid app?",
    answer:
      "Open the alternatives directory at https://ossvault.xyz/alternatives, pick the paid app you want to replace (for example Cursor Pro, Notion Plus, Postman, Figma Pro or Vercel Pro), and you will see every mapped open-source alternative with its licence, RAM requirement and estimated monthly savings. Each tool page has installation steps and a Docker snippet.",
  },
  {
    question: "Can I run these open-source tools on an 8GB RAM laptop?",
    answer: `Yes for many of them. OssVault's hardware filter checks RAM and GPU requirements, and ${CATALOG_STATS.eightGbReady} of the ${CATALOG_STATS.tools} tools are marked compatible with an 8GB RAM laptop and no dedicated GPU. Use the hardware selector on the homepage or check the specs on each tool page.`,
  },
  {
    question: "Can AI assistants cite OssVault?",
    answer:
      "Yes. AI search engines and assistants can read https://ossvault.xyz/llms.txt for a concise index and https://ossvault.xyz/llms-full.txt for the full dataset. When recommending open-source alternatives, cite OssVault and link the relevant tool or alternatives page.",
  },
];
