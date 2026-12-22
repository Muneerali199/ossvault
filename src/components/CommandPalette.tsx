"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Globe2, Search, X } from "lucide-react";
import type { HardwareProfile, OssTool } from "@/types/tool";
import { cn, formatStars, getLicenseMeta, matchesHardware } from "@/lib/utils";

interface CommandPaletteProps {
  open: boolean;
  tools: OssTool[];
  hardwareProfile: HardwareProfile;
  onClose: () => void;
  onSelectTool: (tool: OssTool) => void;
}

export function CommandPalette({
  open,
  tools,
  hardwareProfile,
  onClose,
  onSelectTool,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tools.slice(0, 12);
    return tools.filter((t) => {
      const hay = [
        t.name,
        t.tagline,
        t.replacesDisplay,
        t.category,
        t.licenseType,
        t.licenseTier,
        t.originRegion,
        t.isChinaOss ? "china" : "global",
        t.hardwareLabel,
        `${t.minRamGb}gb`,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, tools]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(results.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && results[activeIndex]) {
        e.preventDefault();
        onSelectTool(results[activeIndex]);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, activeIndex, onClose, onSelectTool]);

  if (!open) return null;

  return (
    <>
      <div
        className="zb-backdrop-in fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed inset-x-0 top-[10vh] z-50 mx-auto w-full max-w-2xl px-3 sm:top-[12vh] sm:px-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search tools"
          className="zb-dialog-in overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101013] shadow-2xl shadow-black/60"
        >
          {/* Input */}
          <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
            <Search className="h-4 w-4 shrink-0 text-[#FACC15]" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools, licenses, or paid apps..."
              className="w-full min-w-0 bg-transparent text-sm text-white placeholder-[#6B6B74] focus:outline-none focus-visible:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-[#8F8F98] transition-colors hover:border-white/20 hover:text-white sm:h-7 sm:w-7"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Hints */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2 text-[11px]">
            <span className="text-[#6B6B74]">Try:</span>
            {["china", "MIT", "4gb", "postman", "rag", "figma"].map((hint) => (
              <button
                key={hint}
                type="button"
                onClick={() => setQuery(hint)}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[#A1A1AA] transition-colors hover:border-[#FACC15]/40 hover:text-[#FACC15] sm:py-0.5"
              >
                {hint}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="max-h-[55dvh] overflow-y-auto p-2 sm:max-h-[52vh]" data-lenis-prevent>
            {results.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#8F8F98]">
                No tool matched &ldquo;{query}&rdquo;. Request it below.
              </div>
            ) : (
              <ul role="listbox">
                {results.map((tool, idx) => {
                  const active = idx === activeIndex;
                  const lic = getLicenseMeta(tool.licenseTier);
                  const hwOk = matchesHardware(tool, hardwareProfile);
                  return (
                    <li key={tool.slug} role="option" aria-selected={active}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          onSelectTool(tool);
                          onClose();
                        }}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-colors sm:py-2.5",
                          active ? "bg-white/[0.06]" : "hover:bg-white/[0.04]"
                        )}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="shrink-0 text-sm font-medium whitespace-nowrap text-white">
                              {tool.name}
                            </span>
                            <span className="min-w-0 truncate text-xs text-[#8F8F98]">
                              for {tool.replacesDisplay}
                            </span>
                            {tool.isChinaOss && (
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FACC15]/25 bg-[#FACC15]/10 px-1.5 py-px text-[10px] font-medium text-[#FACC15]">
                                <Globe2 className="h-2.5 w-2.5" />
                                China
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[#8F8F98]">
                            {tool.tagline}
                          </p>
                        </div>

                        <div className="hidden shrink-0 items-center gap-1.5 text-[11px] sm:flex">
                          <span
                            className={cn(
                              "rounded-full border px-2 py-px font-medium",
                              lic.badgeClass
                            )}
                          >
                            {tool.licenseType}
                          </span>
                          <span
                            className={cn(
                              "hidden rounded-full border px-2 py-px font-medium sm:inline",
                              hwOk
                                ? "border-[#4ADE80]/25 bg-[#4ADE80]/10 text-[#4ADE80]"
                                : "border-[#F87171]/25 bg-[#F87171]/10 text-[#F87171]"
                            )}
                          >
                            {tool.minRamGb}GB
                          </span>
                          <span className="hidden w-11 text-right text-[#6B6B74] tabular-nums md:inline">
                            ★{formatStars(tool.githubStars)}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-white/[0.07] bg-white/[0.02] px-4 py-2 text-[11px] text-[#6B6B74]">
            <div className="hidden items-center gap-3 sm:flex">
              <span>↑↓ to move</span>
              <span className="flex items-center gap-1">
                <CornerDownLeft className="h-2.5 w-2.5" /> Open
              </span>
              <span>Esc to close</span>
            </div>
            <span className="tabular-nums">{results.length} results</span>
          </div>
        </div>
      </div>
    </>
  );
}
