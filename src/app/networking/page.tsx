import type { Metadata } from "next";
import { NetworkingPage } from "@/components/NetworkingPage";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildGraph,
  buildPageMetadata,
} from "@/lib/seo";

const TITLE =
  "Networking Roadmap — 7 Free Playlists from Packets to CCNA & Wireshark";
const DESCRIPTION =
  "Free computer networking roadmap: packets, switches, routers and OSI/TCP-IP mental model, subnetting and CIDR, TCP/IP deep dive, CCNA 200-301 core and hands-on labs, and Wireshark packet analysis. 7 playlists, 6 phases, ₹0.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/networking",
  keywords: [
    "networking roadmap",
    "free computer networks course",
    "learn networking free",
    "CCNA 200-301 free course",
    "subnetting tutorial",
    "Wireshark course",
    "computer networks interview prep",
  ],
  imageTitle: "Networking Roadmap — Packet by Packet",
  imageSubtitle:
    "7 free playlists, 6 phases: OSI/TCP-IP, subnetting, protocols, CCNA 200-301 core, hands-on labs and Wireshark analysis.",
  imageTag: "Free roadmap",
});

export default function Page() {
  const pageUrl = absoluteUrl("/networking");
  const resourceId = `${pageUrl}#learning-resource`;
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
              "OSI and TCP/IP models",
              "Subnetting and CIDR",
              "TCP and UDP",
              "HTTP, DNS and TLS",
              "Routing and switching",
              "VLANs",
              "CCNA 200-301",
              "Wireshark packet analysis",
            ],
            provider: { "@id": `${SITE_URL}/#organization` },
          },
          buildBreadcrumbJsonLd(
            [
              { name: "Home", path: "/" },
              { name: "Networking roadmap", path: "/networking" },
            ],
            `${pageUrl}#breadcrumb`
          ),
        ])}
      />
      <NetworkingPage />
    </>
  );
}
