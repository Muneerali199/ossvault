import type { Metadata } from "next";
import { FrontendPage } from "@/components/FrontendPage";

export const metadata: Metadata = {
  title:
    "Frontend Development Roadmap — 7 Free Playlists from HTML to Next.js | OssVault",
  description:
    "Free frontend development roadmap: HTML, CSS, JavaScript, hands-on projects, React, Next.js App Router, SEO and deployment. 7 hand-picked YouTube playlists, 5 phases, 19 free resources, ₹0.",
};

export default function Page() {
  return <FrontendPage />;
}
