import type { Metadata } from "next";
import { UiUxPage } from "@/components/UiUxPage";

export const metadata: Metadata = {
  title: "UI/UX Design Roadmap — 9 Free Playlists from Zero to Portfolio | OssVault",
  description:
    "Free UI/UX design roadmap: design theory, typography, Figma, Auto Layout, Framer motion and UX case studies. 9 hand-picked YouTube playlists, 5 phases, 23 free resources, ₹0.",
};

export default function Page() {
  return <UiUxPage />;
}
