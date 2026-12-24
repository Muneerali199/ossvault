import { ALL_OSS_TOOLS, ALL_PAID_SAAS } from "@/data/tools";
import { CLI_PRESETS } from "@/data/cli-presets";
import { getOrderedAlternatives } from "@/lib/catalog";

export const dynamic = "force-static";

/**
 * Compact catalog for the `npx ossvault` CLI.
 * The CLI fetches this at runtime, so new catalog tools reach users without
 * publishing a new npm package.
 */
export function GET() {
  const tools = ALL_OSS_TOOLS.map((t) => ({
    slug: t.slug,
    name: t.name,
    tagline: t.tagline,
    category: t.category,
    replacesSlugs: t.replacesSlugs,
    replacesDisplay: t.replacesDisplay,
    estimatedSavingsInr: t.estimatedSavingsInr,
    githubUrl: t.githubUrl,
    websiteUrl: t.websiteUrl,
    githubStars: t.githubStars,
    licenseType: t.licenseType,
    licenseTier: t.licenseTier,
    licenseNote: t.licenseNote,
    isChinaOss: t.isChinaOss,
    minRamGb: t.minRamGb,
    storageGb: t.storageGb,
    gpuRequired: t.gpuRequired,
    hardwareLabel: t.hardwareLabel,
    installCommand: t.installCommand,
    dockerServiceName: t.dockerServiceName,
    dockerServiceSnippet: t.dockerServiceSnippet,
    dockerEnvExample: t.dockerEnvExample,
    dockerPort: t.dockerPort,
  }));

  const paid = ALL_PAID_SAAS.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    monthlyCostInr: p.monthlyCostInr,
    monthlyCostUsd: p.monthlyCostUsd,
    shortDesc: p.shortDesc,
    defaultSwap: p.defaultSwapSlug,
    alternatives: getOrderedAlternatives(p).map((t) => t.slug),
  }));

  return Response.json(
    {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      site: "https://ossvault.xyz",
      stats: {
        tools: tools.length,
        paidTools: paid.length,
        presets: CLI_PRESETS.length,
      },
      presets: CLI_PRESETS,
      paid,
      tools,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600",
      },
    }
  );
}
