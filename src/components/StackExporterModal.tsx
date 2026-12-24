"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Download, FileCode2, Info, Terminal, X } from "lucide-react";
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
  const [cliCopied, setCliCopied] = useState(false);
  const cliCommand = `npx ossvault pull ${tools.map((t) => t.slug).join(" ")}`;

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

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
      setCliCopied(true);
      trackEvent("cli_command_copy", { tool_count: tools.length });
      setTimeout(() => setCliCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <div
        className="zb-backdrop-in fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Export your stack"
          className="zb-dialog-in flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C0C0F] shadow-2xl shadow-black/60 sm:max-h-[88vh]"
        >
          <div className="flex items-start justify-between gap-3 border-b border-white/[0.07] px-4 py-4 sm:gap-4 sm:px-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-medium text-[#FACC15]">
                <FileCode2 className="h-3.5 w-3.5" />
                Export stack
              </div>
              <h2 className="mt-1 text-base font-semibold tracking-tight text-white sm:text-lg">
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-[#8F8F98] transition-colors hover:border-white/20 hover:text-white sm:h-8 sm:w-8"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {bundle.skippedCliOnly.length > 0 && (
            <div className="flex items-start gap-2.5 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-[11px] text-[#A1A1AA] sm:px-6">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
              <span>
                Native tools listed inside{" "}
                <strong className="text-white">README.md</strong>:{" "}
                {bundle.skippedCliOnly.map((t) => t.name).join(", ")}.
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] pr-2 pl-1 sm:px-4">
            <div className="flex min-w-0">
              {(
                [
                  { id: "compose", label: "docker-compose.yml", short: "compose.yml" },
                  { id: "env", label: ".env.example", short: ".env" },
                  { id: "readme", label: "README.md", short: "README.md" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "border-b-2 px-2.5 py-3 font-mono text-[11px] whitespace-nowrap transition-colors sm:px-4 sm:py-2.5 sm:text-xs",
                    tab === t.id
                      ? "border-[#FACC15] text-[#FACC15]"
                      : "border-transparent text-[#8F8F98] hover:text-white"
                  )}
                >
                  <span className="sm:hidden">{t.short}</span>
                  <span className="hidden sm:inline">{t.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 text-[11px] text-white transition-colors hover:bg-white/[0.07] sm:h-auto sm:py-1 sm:text-xs"
            >
              {copied ? (
                <Check className="h-3 w-3 text-[#4ADE80]" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <pre
            className="min-h-0 flex-1 overflow-auto bg-[#08080A] p-4 font-mono text-[11px] leading-relaxed text-[#E5E5E5] sm:p-5 sm:text-xs"
            data-lenis-prevent
          >
            <code>{activeContent}</code>
          </pre>

          <div className="flex flex-col gap-2 border-t border-white/[0.07] bg-white/[0.02] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6">
            <span className="flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#FACC15] uppercase">
              <Terminal className="h-3.5 w-3.5" />
              Run via CLI
            </span>
            <div className="flex min-w-0 items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-lg border border-white/[0.08] bg-[#08080A] px-2.5 py-1.5 font-mono text-[10px] text-[#E5E5E5] sm:text-[11px]">
                {cliCommand}
              </code>
              <button
                type="button"
                onClick={handleCopyCli}
                aria-label="Copy npx ossvault command"
                className="flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.03] px-2.5 text-[11px] text-white transition-colors hover:bg-white/[0.07]"
              >
                {cliCopied ? (
                  <Check className="h-3 w-3 text-[#4ADE80]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {cliCopied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/[0.07] bg-white/[0.02] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6">
            <span className="text-xs text-[#8F8F98]">
              Next:{" "}
              <code className="text-white">
                cp .env.example .env && docker compose up -d
              </code>
            </span>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => {
                  trackEvent("export_download", {
                    file: activeFilename,
                    tool_count: tools.length,
                  });
                  downloadTextFile(activeFilename, activeContent);
                }}
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 text-xs whitespace-nowrap text-white transition-colors hover:bg-white/[0.07] sm:h-9 sm:w-auto"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                Download {activeFilename}
              </button>
              <button
                type="button"
                onClick={handleDownloadAll}
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-[#FACC15] px-4 text-xs font-semibold whitespace-nowrap text-[#08080a] transition-colors hover:bg-[#FDE047] sm:h-9 sm:w-auto"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                Download all 3 files
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
