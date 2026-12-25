"use client";

import { Link2, Loader2, Terminal, Zap } from "lucide-react";
import { useLocalEngine } from "@/components/LocalEngineProvider";
import { cn } from "@/lib/utils";
import type { LocalEngineStatus } from "@/lib/local-engine";

const BADGE_META: Record<
  LocalEngineStatus,
  {
    short: string;
    title: string;
    className: string;
  }
> = {
  checking: {
    short: "Checking",
    title: "Checking for the OssVault Local Engine…",
    className:
      "border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] hover:border-white/[0.2] hover:text-white",
  },
  connected: {
    short: "Connected",
    title:
      "Local Engine connected — click to see running apps and manage localhost tools",
    className:
      "border-[#4ADE80]/35 bg-[#4ADE80]/10 text-[#4ADE80] hover:border-[#4ADE80]/70 hover:bg-[#4ADE80]/15",
  },
  unpaired: {
    short: "Pair",
    title:
      "Local Engine needs pairing — click to paste the token from your terminal",
    className:
      "border-[#FACC15]/40 bg-[#FACC15]/10 text-[#FACC15] hover:border-[#FACC15]/80 hover:bg-[#FACC15]/15",
  },
  disconnected: {
    short: "Connect",
    title:
      "Local Engine is not running — click to start it and run tools on your laptop",
    className:
      "border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] hover:border-[#FACC15]/50 hover:text-white",
  },
};

export function LocalEngineBadge() {
  const { status, openDialog, toolStates } = useLocalEngine();
  const meta = BADGE_META[status];
  const hasStartingTask = Object.values(toolStates).some(
    (state) => state.status === "starting"
  );

  return (
    <button
      type="button"
      onClick={openDialog}
      aria-label={meta.title}
      title={meta.title}
      className={cn(
        "group relative flex h-10 w-10 shrink-0 items-center justify-center gap-1.5 rounded-full border text-[12px] font-semibold transition-all duration-300 active:scale-[0.97] sm:w-auto sm:px-3 lg:w-10 lg:px-0",
        meta.className
      )}
    >
      {status === "checking" ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
      ) : status === "connected" ? (
        <Zap className="h-3.5 w-3.5" aria-hidden="true" />
      ) : status === "unpaired" ? (
        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span className="hidden sm:inline lg:hidden">{meta.short}</span>
      {status === "connected" && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#0b0b0e] bg-[#4ADE80]",
            hasStartingTask && "animate-pulse"
          )}
        />
      )}
    </button>
  );
}
