import type { Metadata } from "next";
import { GitHubPage } from "@/components/GitHubPage";
import { JsonLd } from "@/components/JsonLd";
import { GIT_CERTIFICATIONS, GIT_PILLARS } from "@/data/git-roadmap";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "Git & GitHub Mastery — 7 Free Playlists, Guide & Free Certifications";
const DESCRIPTION =
  "Free Git & GitHub roadmap: 7 hand-picked zero-overlap playlists covering Git internals, rebase, cherry-pick and stash, GitHub Actions CI/CD, your first open-source PR, hackathons and GSoC 2026. 5-phase guide, daily commands cheat sheet, free certificates and free references — ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/git",
  keywords: [
    "Git and GitHub roadmap",
    "free Git course",
    "learn Git GitHub free",
    "GitHub Actions free course",
    "open source contribution guide",
    "first pull request guide",
    "GSoC 2026 preparation",
    "free Git certificate",
    "Git commands cheat sheet",
  ],
  imageTitle: "Git & GitHub — Zero to merged PR",
  imageSubtitle:
    "Top 7 zero-overlap playlists, 5-phase guide, free certificates and a daily-driver commands cheat sheet.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/git");
  const resourceId = `${pageUrl}#learning-resource`;
  const playlistListId = `${pageUrl}#playlists`;

  return (
    <>
      <JsonLd
        data={buildGraph([
          {
            "@type": "WebPage",
            "@id": `${pageUrl}#webpage`,
            url: pageUrl,
            name: TITLE,
            description: DESCRIPTION,
            isPartOf: { "@id": `${SITE_URL}/#website` },
            about: { "@id": `${SITE_URL}/#webapp` },
            mainEntity: { "@id": resourceId },
            breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            inLanguage: "en",
          },
          {
            "@type": "LearningResource",
            "@id": resourceId,
            name: TITLE,
            description: DESCRIPTION,
            url: pageUrl,
            learningResourceType: "Roadmap",
            educationalLevel: "Beginner to advanced",
            isAccessibleForFree: true,
            inLanguage: "en",
            teaches: [
              "Git basics",
              "Staging area and commits",
              "Branching and merging",
              "Interactive rebase",
              "Cherry-pick and stash",
              "Reflog recovery",
              "GitHub Actions",
              "CI/CD",
              "Open-source contributions",
              "Pull requests",
              "Hackathons and GSoC",
            ],
            numberOfItems: GIT_CERTIFICATIONS.filter(
              (cert) => cert.certificate === "Free certificate"
            ).length,
            provider: { "@id": `${SITE_URL}/#organization` },
            hasPart: { "@id": playlistListId },
          },
          {
            "@type": "ItemList",
            "@id": playlistListId,
            name: "Top 7 Git, GitHub & Open Source playlists (zero overlap)",
            numberOfItems: GIT_PILLARS.length,
            itemListElement: GIT_PILLARS.map((pillar, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: pillar.url,
              name: pillar.playlistTitle,
            })),
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Learn", path: "/learn" },
              { name: "Git & GitHub roadmap", path: "/git" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <GitHubPage />
    </>
  );
}
