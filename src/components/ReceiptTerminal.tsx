"use client";

import { useRef, useState } from "react";
import {
  Camera,
  Check,
  Copy,
  Download,
  FileCode2,
  RefreshCw,
  Terminal,
  Trash2,
  X,
} from "lucide-react";
import type { HardwareProfile, OssTool, PaidSaasTool } from "@/types/tool";
import { cn, formatInr, getLicenseMeta, matchesHardware } from "@/lib/utils";
import { RollingCounter } from "./RollingCounter";

interface ReceiptItem {
  paid: PaidSaasTool;
  swap: OssTool;
  alternatives: OssTool[];
}

interface ReceiptTerminalProps {
  items: ReceiptItem[];
  extraTools: OssTool[];
  hardwareProfile: HardwareProfile;
  annualSavings: number;
  monthlySavings: number;
  onRemovePaid: (paidSlug: string) => void;
  onRemoveExtra: (ossSlug: string) => void;
  onCycleSwap: (paidSlug: string) => void;
  onSelectTool: (tool: OssTool) => void;
  onOpenExporter: () => void;
  onClearAll: () => void;
}

export function ReceiptTerminal({
  items,
  extraTools,
  hardwareProfile,
  annualSavings,
  monthlySavings,
  onRemovePaid,
  onRemoveExtra,
  onCycleSwap,
  onSelectTool,
  onOpenExporter,
  onClearAll,
}: ReceiptTerminalProps) {
  const receiptCaptureRef = useRef<HTMLDivElement>(null);
  const [pngState, setPngState] = useState<
    "idle" | "busy" | "copied" | "downloaded" | "error"
  >("idle");
  const [cliCopied, setCliCopied] = useState(false);

  const hasSelection = items.length > 0 || extraTools.length > 0;
  const totalCount = items.length + extraTools.length;
  const cliSlugs = [
    ...new Set([
      ...items.map((item) => item.swap.slug),
      ...extraTools.map((tool) => tool.slug),
    ]),
  ];
  const cliCommand = `npx ossvault pull ${cliSlugs.join(" ")}`;

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCliCopied(true);
      setTimeout(() => setCliCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const handleCopyPng = async () => {
    const node = receiptCaptureRef.current;
    if (!node || pngState === "busy") return;
    setPngState("busy");

    try {
      // Lazy-load the PNG renderer only when the user asks for it
      const { toBlob, toPng } = await import("html-to-image");
      const options = {
        pixelRatio: 2,
        backgroundColor: "#08080a",
        cacheBust: true,
        filter: (el: Node) =>
          !(el instanceof HTMLElement && el.dataset?.exportIgnore === "true"),
        style: { margin: "0" },
      };

      const canCopyImage =
        typeof ClipboardItem !== "undefined" &&
        typeof navigator.clipboard?.write === "function";

      if (canCopyImage) {
        const blob = await toBlob(node, options);
        if (blob) {
          try {
            await navigator.clipboard.write([
              new ClipboardItem({ "image/png": blob }),
            ]);
            setPngState("copied");
            setTimeout(() => setPngState("idle"), 2400);
            return;
          } catch {
            // Fall through to download if clipboard permission is denied
          }
        }
      }

      const dataUrl = await toPng(node, options);
      const a = document.createElement("a");
      a.download = `ossvault-stack-${annualSavings}.png`;
      a.href = dataUrl;
      a.click();
      setPngState("downloaded");
      setTimeout(() => setPngState("idle"), 2400);
    } catch {
      setPngState("error");
      setTimeout(() => setPngState("idle"), 2400);
    }
  };

  return (
    <div id="receipt-terminal" className="scroll-mt-24">
      <div
        ref={receiptCaptureRef}
        className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0f0f13] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]"
      >
        {/* Savings */}
        <div className="border-b border-white/[0.06] px-5 py-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-[#A1A1AA]">Saved every year</span>
            {hasSelection && (
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex items-center gap-1 text-xs text-[#8F8F98] transition-colors hover:text-[#F87171]"
                data-export-ignore="true"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            )}
          </div>

          <div className="mt-1.5 flex items-baseline gap-2">
            <RollingCounter
              value={annualSavings}
              className="text-4xl font-semibold tracking-tight text-[#FACC15] tabular-nums sm:text-[42px]"
            />
            <span className="text-sm text-[#8F8F98]">/ year</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[13px] text-[#8F8F98]">
            <span>
              Monthly saving:{" "}
              <span className="text-white tabular-nums">
                {formatInr(monthlySavings)}
              </span>
            </span>
            <span className="text-[#4ADE80]">
              {totalCount} free tool{totalCount === 1 ? "" : "s"}
            </span>
          </div>
        </div>

        {/* Line items */}
        <div className="max-h-[380px] overflow-y-auto px-5 py-2" data-lenis-prevent>
          {!hasSelection ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#A1A1AA]">Nothing selected yet</p>
              <p className="mt-1 text-[13px] text-[#8F8F98]">
                Pick the paid tools you use on the left. We show the free swap for each one.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {items.map(({ paid, swap, alternatives }) => {
                const lic = getLicenseMeta(swap.licenseTier);
                const hwOk = matchesHardware(swap, hardwareProfile);
                return (
                  <li key={paid.slug} className="zb-item-in py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm">
                          <span className="text-[#8F8F98] line-through decoration-[#F87171]/50">
                            {paid.name}
                          </span>
                          <span className="text-[#8F8F98]">→</span>
                          <button
                            type="button"
                            onClick={() => onSelectTool(swap)}
                            className="font-medium text-white hover:text-[#FACC15]"
                          >
                            {swap.name}
                          </button>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              "rounded-full border px-2 py-px text-[10px] font-medium leading-4",
                              lic.badgeClass
                            )}
                          >
                            {swap.licenseType}
                          </span>
                          <span
                            className={cn(
                              "rounded-full border px-2 py-px text-[10px] font-medium leading-4",
                              hwOk
                                ? "border-[#4ADE80]/25 bg-[#4ADE80]/10 text-[#4ADE80]"
                                : "border-[#F87171]/25 bg-[#F87171]/10 text-[#F87171]"
                            )}
                          >
                            {hwOk ? swap.hardwareLabel : `Needs ${swap.minRamGb}GB+`}
                          </span>
                          {swap.isChinaOss && (
                            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-px text-[10px] leading-4 text-[#A1A1AA]">
                              China OSS
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <span className="text-xs font-medium text-[#4ADE80] tabular-nums">
                          +{formatInr(paid.monthlyCostInr)}
                        </span>
                        {alternatives.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onCycleSwap(paid.slug)}
                            title="Switch to another free tool"
                            data-export-ignore="true"
                            className="rounded p-1 text-[#8F8F98] transition-colors hover:text-[#FACC15]"
                          >
                            <RefreshCw className="h-3 w-3" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onRemovePaid(paid.slug)}
                          aria-label={`Remove ${paid.name}`}
                          data-export-ignore="true"
                          className="rounded p-1 text-[#8F8F98] transition-colors hover:text-[#F87171]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}

              {extraTools.map((tool) => {
                const lic = getLicenseMeta(tool.licenseTier);
                const hwOk = matchesHardware(tool, hardwareProfile);
                return (
                  <li key={`extra-${tool.slug}`} className="zb-item-in py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-sm">
                          <span className="text-[#8F8F98]">+</span>
                          <button
                            type="button"
                            onClick={() => onSelectTool(tool)}
                            className="font-medium text-white hover:text-[#FACC15]"
                          >
                            {tool.name}
                          </button>
                          <span className="text-[11px] text-[#8F8F98]">
                            ({tool.replacesDisplay})
                          </span>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span
                            className={cn(
                              "rounded-full border px-2 py-px text-[10px] font-medium leading-4",
                              lic.badgeClass
                            )}
                          >
                            {tool.licenseType}
                          </span>
                          <span
                            className={cn(
                              "rounded-full border px-2 py-px text-[10px] font-medium leading-4",
                              hwOk
                                ? "border-[#4ADE80]/25 bg-[#4ADE80]/10 text-[#4ADE80]"
                                : "border-[#F87171]/25 bg-[#F87171]/10 text-[#F87171]"
                            )}
                          >
                            {tool.hardwareLabel}
                          </span>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <span className="text-xs font-medium text-[#4ADE80] tabular-nums">
                          +{formatInr(tool.estimatedSavingsInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveExtra(tool.slug)}
                          aria-label={`Remove ${tool.name}`}
                          data-export-ignore="true"
                          className="rounded p-1 text-[#8F8F98] transition-colors hover:text-[#F87171]"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer mark */}
        <div className="border-t border-white/[0.06] px-5 py-3 text-center text-[11px] text-[#8F8F98]">
          OssVault · Free tools, zero monthly bills
        </div>
      </div>

      {/* CLI command */}
      {hasSelection && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0c0c0f] px-3 py-2.5">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
          <code className="min-w-0 flex-1 truncate font-mono text-[10px] text-[#E5E5E5] sm:text-[11px]">
            {cliCommand}
          </code>
          <button
            type="button"
            onClick={handleCopyCli}
            aria-label="Copy npx ossvault command"
            className="flex shrink-0 items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2 py-1 text-[10px] text-white transition-colors hover:bg-white/[0.07]"
          >
            {cliCopied ? (
              <Check className="h-3 w-3 text-[#4ADE80]" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            {cliCopied ? "Copied" : "Copy"}
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={onOpenExporter}
          disabled={!hasSelection}
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 text-sm font-semibold whitespace-nowrap text-[#08080a] transition-colors hover:bg-[#FDE047] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FileCode2 className="h-4 w-4 shrink-0" />
          <span>Export compose file</span>
        </button>

        <button
          type="button"
          onClick={handleCopyPng}
          disabled={!hasSelection || pngState === "busy"}
          className={cn(
            "flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40",
            pngState === "copied" || pngState === "downloaded"
              ? "border-[#4ADE80]/40 bg-[#4ADE80]/10 text-[#4ADE80]"
              : "border-white/[0.1] bg-white/[0.03] text-white hover:bg-white/[0.07]"
          )}
        >
          {pngState === "copied" ? (
            <>
              <Check className="h-4 w-4" />
              <span>Copied as image</span>
            </>
          ) : pngState === "downloaded" ? (
            <>
              <Download className="h-4 w-4" />
              <span>Image saved</span>
            </>
          ) : pngState === "busy" ? (
            <span>Creating image…</span>
          ) : (
            <>
              <Camera className="h-4 w-4" />
              <span>Copy as image</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
