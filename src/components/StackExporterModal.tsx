"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Download, FileCode2, Info, X } from "lucide-react";
import type { OssTool } from "@/types/tool";
import { downloadTextFile, generateStackBundle } from "@/lib/exporter";
import { cn, formatInr } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface StackExporterModalProps {
  open: boolean;
  tools: OssTool[];
  annualSavingsInr: number;
  onClose: () => void;
}

type Tab = "compose" | "env" | "readme";

export function StackExporterModal({
  open,
  tools,
  annualSavingsInr,
  onClose,
}: StackExporterModalProps) {
  const [tab, setTab] = useState<Tab>("compose");
  const [copied, setCopied] = useState(false);

  const bundle = useMemo(
    () => generateStackBundle(tools, annualSavingsInr),
    [tools, annualSavingsInr]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const activeContent =
    tab === "compose"
      ? bundle.dockerCompose
      : tab === "env"
        ? bundle.envExample
        : bundle.readme;

  const activeFilename =
    tab === "compose"
      ? "docker-compose.yml"
      : tab === "env"
        ? ".env.example"
        : "README.md";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeContent);
      setCopied(true);
      trackEvent("export_copy", { file: activeFilename, tool_count: tools.length });
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const handleDownloadAll = () => {
    trackEvent("stack_export", {
      files: 3,
      tool_count: tools.length,
      annual_savings_inr: annualSavingsInr,
    });
    downloadTextFile("docker-compose.yml", bundle.dockerCompose, "text/yaml");
    setTimeout(
      () => downloadTextFile(".env.example", bundle.envExample, "text/plain"),
      200
    );
    setTimeout(
      () => downloadTextFile("README.md", bundle.readme, "text/markdown"),
      400
    );
  };

  return (
    <>
      <div
        className="zb-backdrop-in fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Export your stack"
          className="zb-dialog-in flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C0C0F] shadow-2xl shadow-black/60"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] px-6 py-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#FACC15]">
                <FileCode2 className="h-3.5 w-3.5" />
                Export stack
              </div>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
                Ready-to-run self-host bundle
              </h2>
              <p className="mt-0.5 text-xs text-[#8F8F98]">
                {bundle.includedCount} Docker service
                {bundle.includedCount === 1 ? "" : "s"} · ~{bundle.totalRamGb}GB
                RAM · saves{" "}
                <span className="text-[#FACC15]">
                  {formatInr(annualSavingsInr)}/yr
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close export dialog"
              className="rounded-full border border-white/[0.08] p-1.5 text-[#8F8F98] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* CLI-only note */}
          {bundle.skippedCliOnly.length > 0 && (
            <div className="flex items-start gap-2.5 border-b border-white/[0.07] bg-white/[0.02] px-6 py-2.5 text-[11px] text-[#A1A1AA]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
              <span>
                Native tools listed inside{" "}
                <strong className="text-white">README.md</strong>:{" "}
                {bundle.skippedCliOnly.map((t) => t.name).join(", ")}.
              </span>
            </div>
          )}

          {/* Tabs */}
          <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.02] px-4">
            <div className="flex">
              {(
                [
                  { id: "compose", label: "docker-compose.yml" },
                  { id: "env", label: ".env.example" },
                  { id: "readme", label: "README.md" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "border-b-2 px-4 py-2.5 font-mono text-xs transition-colors",
                    tab === t.id
                      ? "border-[#FACC15] text-[#FACC15]"
                      : "border-transparent text-[#8F8F98] hover:text-white"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-xs text-white transition-colors hover:bg-white/[0.07]"
            >
              {copied ? (
                <Check className="h-3 w-3 text-[#4ADE80]" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          {/* Code */}
          <pre
            className="flex-1 overflow-auto bg-[#08080A] p-5 font-mono text-xs leading-relaxed text-[#E5E5E5]"
            data-lenis-prevent
          >
            <code>{activeContent}</code>
          </pre>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] bg-white/[0.02] px-6 py-4">
            <span className="text-xs text-[#8F8F98]">
              Next:{" "}
              <code className="text-white">
                cp .env.example .env && docker compose up -d
              </code>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  trackEvent("export_download", {
                    file: activeFilename,
                    tool_count: tools.length,
                  });
                  downloadTextFile(activeFilename, activeContent);
                }}
                className="flex h-9 items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 text-xs text-white transition-colors hover:bg-white/[0.07]"
              >
                <Download className="h-3.5 w-3.5" />
                Download {activeFilename}
              </button>
              <button
                type="button"
                onClick={handleDownloadAll}
                className="flex h-9 items-center gap-1.5 rounded-xl bg-[#FACC15] px-4 text-xs font-semibold text-[#08080a] transition-colors hover:bg-[#FDE047]"
              >
                <Download className="h-3.5 w-3.5" />
                Download all 3 files
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
