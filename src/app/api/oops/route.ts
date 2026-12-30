import {
  OOPS_ARTIFACTS,
  OOPS_CONCEPTS,
  OOPS_FAQ,
  OOPS_PATTERN_GROUPS,
  OOPS_PHASES,
  OOPS_PILLARS,
  OOPS_RESOURCES,
  OOPS_RULES,
  OOPS_SOLID,
} from "@/data/oops-roadmap";

export const dynamic = "force-static";

/**
 * OOP roadmap and full guide data for clients and AI assistants.
 * GET /api/oops
 */
export function GET() {
  const videoCount = OOPS_RESOURCES.reduce(
    (sum, resource) => sum + resource.videos,
    0
  );
  const patternCount = OOPS_PATTERN_GROUPS.reduce(
    (sum, group) => sum + group.patterns.length,
    0
  );

  return Response.json(
    {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      site: "https://ossvault.xyz",
      page: "https://ossvault.xyz/oops",
      topic: {
        name: "Object-Oriented Programming (OOP)",
        fullName: "Object-Oriented Programming and Low-Level Design",
        level: "Beginner to advanced",
        languages: ["Java", "C++"],
        free: true,
        durationWeeks: 20,
      },
      stats: {
        playlists: OOPS_RESOURCES.length,
        videos: videoCount,
        phases: OOPS_PHASES.length,
        pillars: OOPS_PILLARS.length,
        concepts: OOPS_CONCEPTS.length,
        solidPrinciples: OOPS_SOLID.length,
        patternGroups: OOPS_PATTERN_GROUPS.length,
        patterns: patternCount,
        artifacts: OOPS_ARTIFACTS.length,
        faq: OOPS_FAQ.length,
      },
      playlists: OOPS_RESOURCES,
      phases: OOPS_PHASES,
      fourPillars: OOPS_PILLARS,
      concepts: OOPS_CONCEPTS,
      solid: OOPS_SOLID,
      patternGroups: OOPS_PATTERN_GROUPS,
      rules: OOPS_RULES,
      artifacts: OOPS_ARTIFACTS,
      faq: OOPS_FAQ,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600",
      },
    }
  );
}
