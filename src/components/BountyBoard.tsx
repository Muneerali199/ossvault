"use client";

import { useEffect, useState } from "react";
import { ArrowUp, CheckCircle2, Plus, Sparkles, X } from "lucide-react";
import type { CloneBounty, ToolCategory } from "@/types/tool";
import { INITIAL_BOUNTIES } from "@/data/bounties";
import { ALL_CATEGORIES } from "@/data/tools";
import { cn, formatInr } from "@/lib/utils";
import { canStorePreferences } from "@/lib/consent";

const STORAGE_KEY = "zerobill_bounties_v1";
const VOTED_KEY = "zerobill_bounty_votes_v1";

interface BountyBoardProps {
  onOpenToolBySlug: (slug: string) => void;
}

export function BountyBoard({ onOpenToolBySlug }: BountyBoardProps) {
  const [bounties, setBounties] = useState<CloneBounty[]>(INITIAL_BOUNTIES);
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [paidToolName, setPaidToolName] = useState("");
  const [monthlyCost, setMonthlyCost] = useState("1200");
  const [category, setCategory] = useState<ToolCategory>("DevTools");
  const [maxRam, setMaxRam] = useState<4 | 8 | 16>(8);
  const [reason, setReason] = useState("");
  const [handle, setHandle] = useState("");

  useEffect(() => {
    if (!canStorePreferences()) return;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setBounties(JSON.parse(saved));
      const votes = localStorage.getItem(VOTED_KEY);
      if (votes) setVotedIds(JSON.parse(votes));
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistBounties = (next: CloneBounty[]) => {
    setBounties(next);
    if (!canStorePreferences()) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleUpvote = (id: string) => {
    const already = votedIds.includes(id);
    const nextVotes = already
      ? votedIds.filter((v) => v !== id)
      : [...votedIds, id];
    setVotedIds(nextVotes);
    if (canStorePreferences()) {
      try {
        localStorage.setItem(VOTED_KEY, JSON.stringify(nextVotes));
      } catch {
        // ignore
      }
    }
    const next = bounties.map((b) =>
      b.id === id
        ? { ...b, votes: Math.max(1, b.votes + (already ? -1 : 1)) }
        : b
    );
    persistBounties(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paidToolName.trim() || !reason.trim()) return;

    const item: CloneBounty = {
      id: `b-${Date.now()}`,
      paidToolName: paidToolName.trim(),
      category,
      monthlyCostInr: Math.max(0, Number(monthlyCost) || 0),
      reason: reason.trim(),
      requestedBy: handle.trim() || "@student",
      maxRamPreference: maxRam,
      status: "open",
      votes: 1,
      createdAt: new Date().toISOString(),
    };

    persistBounties([item, ...bounties]);
    setPaidToolName("");
    setReason("");
    setHandle("");
    setShowForm(false);
  };

  const sorted = [...bounties].sort((a, b) => b.votes - a.votes);

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder-[#8F8F98] transition-colors focus:border-[#FACC15]/60 focus:bg-white/[0.05] focus:outline-none";

  return (
    <section id="bounty-board" className="scroll-mt-24 py-14 sm:py-24">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
            <Sparkles className="h-4 w-4" />
            03 / Community requests
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Can&apos;t find a <span className="zb-serif text-[#FACC15]">free tool?</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
            Tell us which paid tool you want a free replacement for. The most upvoted
            requests get added first.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className={cn(
            "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition-colors duration-300",
            showForm
              ? "border border-white/[0.14] bg-white/[0.03] text-white hover:border-white/30"
              : "bg-[#FACC15] text-[#08080a] hover:bg-white"
          )}
        >
          {showForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {showForm ? "Cancel" : "Request a tool"}
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="zb-item-in mt-8 grid grid-cols-1 gap-4 rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 sm:grid-cols-2 sm:p-7"
        >
          <div>
            <label className="block text-xs font-medium text-[#A1A1AA]">
              Paid tool name *
            </label>
            <input
              type="text"
              required
              value={paidToolName}
              onChange={(e) => setPaidToolName(e.target.value)}
              placeholder="e.g. Raycast Pro, Framer, Mintlify"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA]">
                Cost / month (₹)
              </label>
              <input
                type="number"
                min={0}
                value={monthlyCost}
                onChange={(e) => setMonthlyCost(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA]">
                Max RAM
              </label>
              <select
                value={maxRam}
                onChange={(e) =>
                  setMaxRam(Number(e.target.value) as 4 | 8 | 16)
                }
                className={inputClass}
              >
                <option value={4}>4GB VPS</option>
                <option value={8}>8GB Laptop</option>
                <option value={16}>16GB Mac</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#A1A1AA]">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ToolCategory)}
              className={inputClass}
            >
              {ALL_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#A1A1AA]">
              Your handle (optional)
            </label>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="@you"
              className={inputClass}
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#A1A1AA]">
              Which features do you need? *
            </label>
            <textarea
              required
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Features, license preference (MIT/Apache), or laptop limits..."
              className={inputClass}
            />
          </div>

          <div className="flex sm:col-span-2 sm:justify-end">
            <button
              type="submit"
              className="h-11 w-full rounded-full bg-[#FACC15] px-6 text-sm font-bold text-[#08080a] transition-colors hover:bg-white sm:w-auto"
            >
              Post request
            </button>
          </div>
        </form>
      )}

      <div className="mt-8 grid grid-cols-1 gap-3 sm:gap-4">
        {sorted.map((b) => {
          const voted = votedIds.includes(b.id);
          return (
            <div
              key={b.id}
              className="group flex items-start gap-3 rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/35 hover:bg-[#101014] sm:gap-4 sm:p-5"
            >
              <button
                type="button"
                onClick={() => handleUpvote(b.id)}
                aria-pressed={voted}
                aria-label={`Upvote ${b.paidToolName}, ${b.votes} votes`}
                className={cn(
                  "flex w-14 shrink-0 flex-col items-center justify-center rounded-2xl border py-2.5 transition-all duration-300 active:scale-95",
                  voted
                    ? "border-[#FACC15]/60 bg-[#FACC15]/10 text-[#FACC15]"
                    : "border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] hover:border-[#FACC15]/50 hover:text-white"
                )}
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span className="mt-0.5 text-xs font-semibold tabular-nums">
                  {b.votes}
                </span>
              </button>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[16px] font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#FACC15]">
                    {b.paidToolName}
                  </h3>
                  <span className="font-mono text-[11px] text-[#F87171] tabular-nums">
                    {formatInr(b.monthlyCostInr)}/mo
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-px font-mono text-[10px] text-[#A1A1AA]">
                    {b.category}
                  </span>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-px font-mono text-[10px] text-[#A1A1AA]">
                    ≤{b.maxRamPreference}GB
                  </span>
                  {b.status === "shipped" ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#4ADE80]/25 bg-[#4ADE80]/10 px-2 py-px font-mono text-[10px] font-medium text-[#4ADE80]">
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      Added
                    </span>
                  ) : b.status === "researching" ? (
                    <span className="rounded-full border border-[#FACC15]/25 bg-[#FACC15]/10 px-2 py-px font-mono text-[10px] font-medium text-[#FACC15]">
                      Looking
                    </span>
                  ) : (
                    <span className="rounded-full border border-white/[0.1] px-2 py-px font-mono text-[10px] text-[#8F8F98]">
                      Open
                    </span>
                  )}
                </div>

                <p className="mt-2 text-[13.5px] leading-relaxed text-[#C7C7CE]">
                  {b.reason}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.04em] text-[#8F8F98]">
                  <span>Requested by {b.requestedBy}</span>
                  {b.matchedToolSlug && (
                    <button
                      type="button"
                      onClick={() => onOpenToolBySlug(b.matchedToolSlug!)}
                      className="inline-flex items-center gap-1 font-semibold text-[#FACC15] transition-colors hover:text-white"
                    >
                      View free tool →
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
