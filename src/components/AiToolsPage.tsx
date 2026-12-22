"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Search } from "lucide-react";
import type { HardwareProfile, OssTool } from "@/types/tool";
import { ALL_OSS_TOOLS, ALL_PAID_SAAS } from "@/data/tools";
import { cn, matchesHardware } from "@/lib/utils";
import { ToolCard } from "./ToolCard";
import { BountyBoard } from "./BountyBoard";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

const ToolDrawer = dynamic(
  () => import("./ToolDrawer").then((m) => m.ToolDrawer),
  { ssr: false }
);
const CommandPalette = dynamic(
  () => import("./CommandPalette").then((m) => m.CommandPalette),
  { ssr: false }
);

export function AiToolsPage() {
  const [hardwareProfile, setHardwareProfile] = useState<HardwareProfile>("8gb");
  const [activeTool, setActiveTool] = useState<OssTool | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [inlineQuery, setInlineQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const aiTools = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();
    return ALL_OSS_TOOLS.filter((tool) => {
      if (tool.category !== "AI" && tool.category !== "Agents & Code") return false;
      if (q) {
        const hay = `${tool.name} ${tool.replacesDisplay} ${tool.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => b.githubStars - a.githubStars);
  }, [inlineQuery]);

  const selectedOssSlugSet = new Set<string>();

  return (
    <div className="min-h-screen bg-[#08080a] text-white">
      <Navbar
        hardwareProfile={hardwareProfile}
        onHardwareChange={setHardwareProfile}
        onOpenCommandPalette={() => setCmdOpen(true)}
      />

      <main>
      <section className="pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FACC15]">Free AI tools</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Best AI tools that cost ₹0.
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
              {aiTools.length} open-source AI tools you can run on your laptop or self-host.
              No API fees, no monthly bills. Click any card for setup steps.
            </p>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#6B6B74]" />
              <input
                type="text"
                value={inlineQuery}
                onChange={(e) => setInlineQuery(e.target.value)}
                placeholder="Search AI tools..."
                className="h-10 w-full rounded-full border border-white/[0.08] bg-white/[0.03] pr-4 pl-9 text-sm text-white placeholder-[#6B6B74] transition-colors focus:border-[#FACC15]/60 focus:outline-none"
              />
            </div>
            <a
              href="/"
              className="flex h-10 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 text-sm text-[#A1A1AA] transition-colors hover:text-white"
            >
              All tools <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {aiTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                hardwareProfile={hardwareProfile}
                inStack={false}
                onOpen={setActiveTool}
                onToggleStack={() => {}}
              />
            ))}
          </div>
        </div>
      </section>
      </main>

      <Footer />

      {activeTool && (
        <ToolDrawer
          tool={activeTool}
          hardwareProfile={hardwareProfile}
          inStack={false}
          onClose={() => setActiveTool(null)}
          onToggleStack={() => {}}
        />
      )}

      {cmdOpen && (
        <CommandPalette
          open={cmdOpen}
          tools={ALL_OSS_TOOLS.filter((t) => t.category === "AI" || t.category === "Agents & Code")}
          hardwareProfile={hardwareProfile}
          onClose={() => setCmdOpen(false)}
          onSelectTool={(tool) => setActiveTool(tool)}
        />
      )}
    </div>
  );
}
