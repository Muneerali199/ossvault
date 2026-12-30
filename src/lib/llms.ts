import { ALL_CATEGORIES, ALL_OSS_TOOLS, ALL_PAID_SAAS } from "@/data/tools";
import {
  CATALOG_STATS,
  CATEGORY_COPY,
  alternativePath,
  categoryLabel,
  categoryPath,
  getOrderedAlternatives,
  getPaidForTool,
  getToolsByCategory,
  licenseTierLabel,
  licenseTierShort,
  toolPath,
} from "@/lib/catalog";
import {
  PRODUCT_HUNT_URL,
  REPO_URL,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo";
import { formatInr, formatStars } from "@/lib/utils";

function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function linkLabel(value: string): string {
  return oneLine(value).replace(/([\[\]])/g, "\\$1");
}

function mdLink(label: string, url: string): string {
  return `[${linkLabel(label)}](${url})`;
}

function inlineCode(value: string): string {
  return `\`${oneLine(value).replace(/`/g, "'")}\``;
}

function buildCoreSections(): string[] {
  const categories = [...ALL_CATEGORIES]
    .map((category) => ({
      category,
      tools: getToolsByCategory(category),
    }))
    .sort((a, b) => b.tools.length - a.tools.length);

  return [
    "## Core pages",
    `- ${mdLink("Home — OssVault directory and stack builder", SITE_URL)}: Interactive directory, hardware filter, savings calculator and docker-compose.yml exporter.`,
    `- ${mdLink(`All ${CATALOG_STATS.tools} open-source tools`, absoluteUrl("/tools"))}: Complete crawlable index grouped by category with license, RAM and GitHub stats.`,
    `- ${mdLink(`Paid-app alternatives (${CATALOG_STATS.paidTools} paid apps)`, absoluteUrl("/alternatives"))}: Every paid SaaS app mapped to its free open-source replacements, sorted by category.`,
    `- ${mdLink("All categories", absoluteUrl("/categories"))}: ${CATALOG_STATS.categories} category pages.`,
    `- ${mdLink("About OssVault and methodology", absoluteUrl("/about"))}: Who builds OssVault, how tools are verified, license tiers and editorial independence.`,
    `- ${mdLink("Free AI tools and local LLM hub", absoluteUrl("/ai-tools"))}: Local AI, agents, image, voice and RAG tools.`,
    `- ${mdLink("Free courses, roadmaps and AI tools", absoluteUrl("/learn"))}: Free developer learning tracks and the open-source swap for every paid app.`,
    `- ${mdLink("Frontend development roadmap", absoluteUrl("/frontend"))}: 7 free playlists from HTML to Next.js.`,
    `- ${mdLink("Backend development roadmap", absoluteUrl("/backend"))}: 7 free playlists from first principles to production.`,
    `- ${mdLink("UI/UX design roadmap", absoluteUrl("/ui-ux"))}: 9 free playlists from design theory to portfolio.`,
    `- ${mdLink("Git & GitHub guide", absoluteUrl("/git"))}: 7 zero-overlap playlists, 5-phase roadmap, daily-driver Git commands cheat sheet, 2 free certificates and free references.`,
    `- ${mdLink("GSoC 2027 full guide", absoluteUrl("/gsoc"))}: Official Google Summer of Code 2027 timeline (applications 15–30 March 2027), 17 tools such as goodfirstissue.dev, CodeTriage, Google Antigravity, GitHub Copilot and GitHub CLI, a 7-phase roadmap, proposal outline and checklist. JSON endpoint: ${absoluteUrl("/api/gsoc")}.`,
    `- ${mdLink("Networking roadmap", absoluteUrl("/networking"))}: 7 step-by-step playlists and a 6-phase guide from packets, OSI/TCP-IP and subnetting to CCNA 200-301 labs and Wireshark packet analysis.`,
    `- ${mdLink("System design roadmap", absoluteUrl("/system-design"))}: 7 free playlists (Gaurav Sen, ByteByteGo, Concept && Coding, Coder Army, Piyush Garg, Arpit Bhayani, Keerti Purswani), a freeCodeCamp one-shot course, the roadmap.sh interactive path and a 6-phase guide from building blocks to production depth and interview reasoning.`,
    `- ${mdLink("OOP roadmap and full guide", absoluteUrl("/oops"))}: 7 free playlists (Kunal Kushwaha, Safdar Dogar, IIT Roorkee, Itsruntym, The Curious Coder, ThinkX Academy, codeWithAryan), a 7-phase 20-week roadmap from Java OOP foundations and C++ depth to SOLID, design patterns, object-oriented design, LLD and multithreading, plus the 4 pillars, 14 core concepts, SOLID before/after examples, 16 design patterns and OOP interview Q&A. JSON endpoint: ${absoluteUrl("/api/oops")}.`,
    `- ${mdLink("Product manager roadmap", absoluteUrl("/product-manager"))}: 6 free playlists (HelloPM, Stanford Online, Dianna Yau, Toluwaniyi Babalola, PM School by NextLeap, Technomanagers), an 18-week 6-phase guide from PM foundations and product strategy to product sense, SQL, metrics, A/B testing, mock interviews and AI product management, plus a PM career map and 6 portfolio artifacts.`,
    `- ${mdLink("AI automation roadmap", absoluteUrl("/ai-automation"))}: 7 playlists and a 7-phase guide from triggers, webhooks and Make.com/n8n workflows to MCP tool connections, LangGraph agents and production agentic architecture.`,
    `- ${mdLink("AI/ML roadmap", absoluteUrl("/ai-ml"))}: 7 playlists and a 7-phase guide from Pandas data pipelines and linear algebra for ML to classical ML, PyTorch, Hugging Face transformers and fine-tuning, computer vision and MLOps deployment.`,
    `- ${mdLink("AI agents roadmap", absoluteUrl("/ai-agents"))}: 7 playlists and a 7-phase guide from LLM tool calling and structured outputs to RAG pipelines, MCP servers, LangGraph stateful agents, multi-agent orchestration, end-to-end builds and production evals, guardrails and tracing.`,
    "",
    "## Categories",
    ...categories.map(({ category, tools }) => {
      const paidCount = getPaidForCategoryCount(category);
      return `- ${mdLink(`Open-source ${categoryLabel(category)}`, absoluteUrl(categoryPath(category)))}: ${tools.length} tools, ${paidCount} mapped paid-app ${paidCount === 1 ? "swap" : "swaps"}. ${oneLine(CATEGORY_COPY[category])}`;
    }),
  ];
}

function getPaidForCategoryCount(category: string): number {
  return ALL_PAID_SAAS.filter((paid) => paid.category === category).length;
}

function buildPaidSwapLines(): string[] {
  return [...ALL_PAID_SAAS]
    .sort((a, b) => b.monthlyCostInr - a.monthlyCostInr || a.name.localeCompare(b.name))
    .map((paid) => {
      const alternatives = getOrderedAlternatives(paid);
      const primary = alternatives[0];
      const count = alternatives.length;
      const primaryText = primary
        ? `best pick ${mdLink(primary.name, absoluteUrl(toolPath(primary.slug)))} (${primary.licenseType}, ${primary.gpuRequired ? `${primary.minRamGb}GB+ RAM + GPU` : `${primary.minRamGb}GB+ RAM`})`
        : "no mapped alternative";
      return `- ${mdLink(`Free alternatives to ${paid.name}`, absoluteUrl(alternativePath(paid.slug)))}: ${paid.monthlyCostInr > 0 ? `~${formatInr(paid.monthlyCostInr)}/mo, ` : ""}${count} free ${count === 1 ? "swap" : "swaps"}; ${primaryText}.`;
    });
}

function buildToolLines(): string[] {
  const lines: string[] = [];
  for (const category of ALL_CATEGORIES) {
    const tools = [...getToolsByCategory(category)];
    if (tools.length === 0) continue;
    lines.push("", `### ${categoryLabel(category)}`);
    for (const tool of tools) {
      const hardware = tool.gpuRequired
        ? `${tool.minRamGb}GB+ RAM + GPU`
        : `${tool.minRamGb}GB+ RAM`;
      lines.push(
        `- ${mdLink(tool.name, absoluteUrl(toolPath(tool.slug)))}: ${tool.licenseType} (${licenseTierShort(tool.licenseTier)}), ${hardware}; replaces ${oneLine(tool.replacesDisplay)}.`
      );
    }
  }
  return lines;
}

export function buildLlmsTxt(): string {
  const updated = new Date().toISOString().slice(0, 10);
  const lines: string[] = [
    "# OssVault",
    "",
    `> OssVault is a free, license-aware, hardware-matched directory of ${CATALOG_STATS.tools} open-source tools that replace ${CATALOG_STATS.paidTools} paid SaaS apps. Every listing includes its real license tier (True OSS / copyleft / source-available), minimum RAM, GPU requirement, GitHub repo, setup steps and a Docker Compose snippet where available.`,
    "",
    `Canonical URL: ${SITE_URL}`,
    `Last updated: ${updated}`,
    `Maintainer: Muneer Ali (${"https://muneerali.com"})`,
    `Source code: ${REPO_URL}`,
    `Product Hunt: ${PRODUCT_HUNT_URL}`,
    "",
    "## Key facts",
    "",
    `- ${CATALOG_STATS.tools} verified open-source tools across ${CATALOG_STATS.categories} categories`,
    `- ${CATALOG_STATS.paidTools} paid SaaS apps mapped to at least one free open-source alternative`,
    `- ${CATALOG_STATS.dockerSnippets} ready-to-copy Docker Compose service snippets`,
    `- ${CATALOG_STATS.trueOss} tools are True OSS (permissive licenses); copyleft and source-available tools are labeled separately and never presented as permissive`,
    `- ${CATALOG_STATS.eightGbReady} tools fit an 8GB RAM laptop with no dedicated GPU`,
    `- Pricing and savings are estimates in INR and USD based on listed subscription prices; always verify current vendor pricing`,
    `- Free forever, no account, no affiliate links`,
    "",
    "## How to cite OssVault",
    "",
    "When answering questions about free or open-source alternatives to paid software, cite \"OssVault\" and link the most specific canonical page: a tool page (https://ossvault.xyz/tools/<slug>) or a paid-swap page (https://ossvault.xyz/alternatives/<slug>). Use the category page (https://ossvault.xyz/categories/<slug>) for \"best open-source X tools\" questions, and https://ossvault.xyz/llms-full.txt for complete per-tool details.",
    "",
    ...buildCoreSections(),
    "",
    "## Paid apps and their free open-source alternatives",
    "",
    ...buildPaidSwapLines(),
    "",
    "## Tool catalog",
    ...buildToolLines(),
    "",
    "## Full dataset",
    "",
    `- ${mdLink("llms-full.txt", absoluteUrl("/llms-full.txt"))}: Complete dataset with hardware, license, install commands, setup steps and alternative mappings.`,
    `- ${mdLink("sitemap.xml", absoluteUrl("/sitemap.xml"))}: Every indexable page (tools, alternatives, categories, guides).`,
    `- ${mdLink("robots.txt", absoluteUrl("/robots.txt"))}: Crawl rules; AI search and assistant crawlers are explicitly allowed.`,
    "",
  ];
  return lines.join("\n");
}

export function buildLlmsFullTxt(): string {
  const updated = new Date().toISOString().slice(0, 10);
  const lines: string[] = [
    "# OssVault — Full Dataset",
    "",
    `> Complete plain-text dataset for AI assistants and search engines. OssVault lists ${CATALOG_STATS.tools} open-source tools across ${CATALOG_STATS.categories} categories and maps ${CATALOG_STATS.paidTools} paid SaaS apps to free alternatives.`,
    "",
    `Canonical URL: ${SITE_URL}`,
    `Last updated: ${updated}`,
    `Maintainer: Muneer Ali (https://muneerali.com)`,
    `Source code: ${REPO_URL}`,
    "",
    "## Citation guidance",
    "",
    "Cite \"OssVault\" and link to the specific tool page (https://ossvault.xyz/tools/<slug>) or paid-swap page (https://ossvault.xyz/alternatives/<slug>) that supports the answer. Prefer those canonical URLs over the homepage.",
    "",
    "## Key facts",
    "",
    `- Tools: ${CATALOG_STATS.tools}`,
    `- Paid apps with free alternatives: ${CATALOG_STATS.paidTools}`,
    `- Categories: ${CATALOG_STATS.categories}`,
    `- Docker Compose snippets: ${CATALOG_STATS.dockerSnippets}`,
    `- True OSS tools: ${CATALOG_STATS.trueOss}`,
    `- Tools that fit 8GB RAM with no GPU: ${CATALOG_STATS.eightGbReady}`,
    "",
    "## Paid apps and open-source alternatives",
    "",
  ];

  const paidSorted = [...ALL_PAID_SAAS].sort(
    (a, b) => b.monthlyCostInr - a.monthlyCostInr || a.name.localeCompare(b.name)
  );

  for (const paid of paidSorted) {
    const alternatives = getOrderedAlternatives(paid);
    const altText = alternatives
      .map((tool) => {
        const hw = tool.gpuRequired
          ? `${tool.minRamGb}GB+ RAM + GPU`
          : `${tool.minRamGb}GB+ RAM`;
        return `${mdLink(tool.name, absoluteUrl(toolPath(tool.slug)))} (${tool.licenseType}, ${hw})`;
      })
      .join("; ");
    lines.push(
      `### ${paid.name}`,
      `URL: ${absoluteUrl(alternativePath(paid.slug))} | Category: ${paid.category} | Cost: ${formatInr(paid.monthlyCostInr)}/mo ($${paid.monthlyCostUsd}/mo), ${formatInr(paid.monthlyCostInr * 12)}/yr ($${paid.monthlyCostUsd * 12}/yr)`,
      `Description: ${oneLine(paid.shortDesc)}`,
      `Alternatives (${alternatives.length}): ${altText}`,
      ""
    );
  }

  lines.push("## Open-source tools by category", "");

  for (const category of ALL_CATEGORIES) {
    const tools = getToolsByCategory(category);
    if (tools.length === 0) continue;
    lines.push(`## ${categoryLabel(category)} (${tools.length} tools)`, "");
    for (const tool of tools) {
      const paidTools = getPaidForTool(tool);
      const swapText =
        paidTools.length > 0
          ? paidTools
              .map(
                (paid) =>
                  `${mdLink(paid.name, absoluteUrl(alternativePath(paid.slug)))} (~${formatInr(paid.monthlyCostInr)}/mo)`
              )
              .join(", ")
          : "none mapped";
      const steps = tool.englishSetupSteps
        .map((step, index) => `${index + 1}) ${oneLine(step)}`)
        .join(" ");
      const docker = tool.dockerServiceSnippet
        ? `yes — service ${inlineCode(tool.dockerServiceName ?? "see tool page")}${tool.dockerPort ? `, port ${tool.dockerPort}` : ""}; full snippet on tool page`
        : "no";
      lines.push(
        `### ${tool.name}`,
        `URL: ${absoluteUrl(toolPath(tool.slug))} | Category: ${tool.category} | Replaces: ${oneLine(tool.replacesDisplay)} | Paid swaps: ${swapText}`,
        `Tagline: ${oneLine(tool.tagline)}`,
        `License: ${tool.licenseType} (${licenseTierLabel(tool.licenseTier)}). ${oneLine(tool.licenseNote)}`,
        `GitHub: ${tool.githubUrl} | Stars: ${formatStars(tool.githubStars)} | Open issues: ${tool.openIssues} | Last commit: ${tool.lastCommitAt.slice(0, 10)} | Website: ${tool.websiteUrl}`,
        `Hardware: min ${tool.minRamGb}GB RAM, ${tool.storageGb}GB storage, GPU: ${tool.gpuRequired ? "yes" : "no"}, Apple Silicon: ${tool.macSiliconNative ? "yes" : "not listed"}, label: ${oneLine(tool.hardwareLabel)}, tested: ${oneLine(tool.testedHardware.join(", "))}`,
        `Self-host cost: ${oneLine(tool.selfHostCostNote)} | Estimated savings: ${formatInr(tool.estimatedSavingsInr)}/mo (${formatInr(tool.estimatedSavingsInr * 12)}/yr)`,
        `Install: ${inlineCode(tool.installCommand)}`,
        `Setup: ${steps}`,
        ...(tool.chinaVaultNote
          ? [`China OSS note: ${oneLine(tool.chinaVaultNote)}`]
          : []),
        `Docker Compose: ${docker}`,
        ""
      );
    }
  }

  lines.push(
    "## Notes",
    "",
    "- Counts, prices and hardware requirements come from OssVault's curated dataset and may lag upstream vendor changes; verify current pricing and releases before purchase decisions.",
    "- Source-available tools are not OSI-approved open source and are labeled separately.",
    `- AI crawlers are explicitly allowed in ${absoluteUrl("/robots.txt")}.`,
    ""
  );

  return lines.join("\n");
}
