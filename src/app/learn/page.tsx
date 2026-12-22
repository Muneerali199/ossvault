import type { Metadata } from "next";
import { LearnPage } from "@/components/LearnPage";

export const metadata: Metadata = {
  title: "Free Courses, Roadmaps & AI Tools — OssVault Learn",
  description:
    "Free courses for every skill, complete developer roadmaps, free AI tools and the open-source swap for every paid app. No signup, no paywall.",
};

export default function Page() {
  return <LearnPage />;
}
