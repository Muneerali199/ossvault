import {
  FEATURED_GSOC_TOOLS,
  GSOC_CHECKLIST,
  GSOC_FAQ,
  GSOC_KEY_DATES,
  GSOC_PHASES,
  GSOC_PROPOSAL_OUTLINE,
  GSOC_TOOL_CATEGORIES,
  GSOC_TOOLS,
} from "@/data/gsoc-guide";

export const dynamic = "force-static";

/**
 * GSoC 2027 guide data for clients and AI assistants.
 * GET /api/gsoc
 */
export function GET() {
  return Response.json(
    {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      site: "https://ossvault.xyz",
      page: "https://ossvault.xyz/gsoc",
      program: {
        name: "Google Summer of Code 2027",
        officialSite: "https://summerofcode.withgoogle.com/",
        rules: "https://summerofcode.withgoogle.com/rules",
        timeline: "https://developers.google.com/open-source/gsoc/timeline",
        applicationWindow: "2027-03-15 to 2027-03-30 18:00 UTC",
        maxProposalsPerContributor: 2,
        maxAcceptedPerContributor: 1,
        eligibility: [
          "18 or older at registration",
          "Student or beginner to open source",
          "Eligible to work in your country of residence",
          "Not a resident of a US-embargoed country",
          "Accepted to GSoC no more than once before",
        ],
      },
      stats: {
        tools: GSOC_TOOLS.length,
        featuredTools: FEATURED_GSOC_TOOLS.length,
        categories: GSOC_TOOL_CATEGORIES.length,
        phases: GSOC_PHASES.length,
        keyDates: GSOC_KEY_DATES.length,
      },
      categories: GSOC_TOOL_CATEGORIES,
      tools: GSOC_TOOLS,
      keyDates: GSOC_KEY_DATES,
      phases: GSOC_PHASES,
      proposalOutline: GSOC_PROPOSAL_OUTLINE,
      checklist: GSOC_CHECKLIST,
      faq: GSOC_FAQ,
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600",
      },
    }
  );
}
