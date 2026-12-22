import type { Metadata } from "next";
import { AiToolsPage } from "@/components/AiToolsPage";

export const metadata: Metadata = {
  title: "Free AI Tools — OssVault",
  description:
    "Open-source AI tools you can run on your laptop or self-host. No API fees, no monthly bills. Setup steps and hardware match for every tool.",
};

export default function Page() {
  return <AiToolsPage />;
}
