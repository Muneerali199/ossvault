import type { Metadata } from "next";
import { GamesPage } from "@/components/GamesPage";
import { JsonLd } from "@/components/JsonLd";
import { CODING_GAMES } from "@/data/coding-games";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const GAME_COUNT = CODING_GAMES.length;

const TITLE = `Learn Coding With Games — ${GAME_COUNT} Free & Paid Games + Small Guide`;
const DESCRIPTION = `Learn coding by playing games: CodeCombat, CheckiO, Human Resource Machine, Flexbox Froggy and ${GAME_COUNT - 4} more hand-picked games for Python, JavaScript, CSS, Git, SQL and logic. Includes a small 5-step guide and honest price labels.`;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/games",
  keywords: [
    "learn coding with games",
    "coding games",
    "free coding games",
    "CodeCombat",
    "CheckiO",
    "Human Resource Machine",
    "Flexbox Froggy",
    "learn Python by playing",
    "learn JavaScript by playing",
    "learn CSS with games",
    "programming games for beginners",
  ],
  imageTitle: "Learn coding. Play games.",
  imageSubtitle: `${GAME_COUNT} games for Python, JavaScript, CSS, Git, SQL and logic, plus a small 5-step guide.`,
  imageTag: "OssVault Games",
});

export default function Page() {
  const pageUrl = absoluteUrl("/games");
  const listId = `${pageUrl}#games`;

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
            mainEntity: { "@id": listId },
            breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
            inLanguage: "en",
          },
          {
            "@type": "ItemList",
            "@id": listId,
            name: "Learn coding with games",
            numberOfItems: GAME_COUNT,
            itemListElement: CODING_GAMES.map((game, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: game.url,
              name: game.name,
            })),
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Learn", path: "/learn" },
              { name: "Coding games", path: "/games" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <GamesPage />
    </>
  );
}
