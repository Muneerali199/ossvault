"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Rocket,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import type { CommunityProject } from "@/types/project";
import { getSupabaseClient } from "@/lib/supabase";
import {
  loadLocalProjects,
  normalizeUrl,
  parseStackInput,
  saveLocalProjects,
  SEED_PROJECTS,
} from "@/lib/projects";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { checkClientRateLimit } from "@/lib/rate-limit-client";
import { useAuth } from "./AuthProvider";
import { useLenisScroll } from "./LenisProvider";

interface ProjectRow {
  id: string;
  title: string;
  tagline: string;
  repo_url: string | null;
  live_url: string | null;
  stack: string[] | null;
  author_name: string;
  owner_id: string;
  created_at: string;
}

interface ProjectInput {
  title: string;
  tagline: string;
  repoUrl: string;
  liveUrl: string;
  stack: string;
}

const inputClass =
  "mt-1.5 w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-sm text-white placeholder-[#8F8F98] transition-colors focus:border-[#FACC15]/60 focus:outline-none";

function mapRow(row: ProjectRow): CommunityProject {
  return {
    id: row.id,
    title: row.title,
    tagline: row.tagline,
    repoUrl: row.repo_url ?? undefined,
    liveUrl: row.live_url ?? undefined,
    stack: Array.isArray(row.stack) ? row.stack : [],
    authorName: row.author_name,
    ownerId: row.owner_id,
    createdAt: row.created_at,
  };
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/* ---------------- Modal shell ---------------- */

function ModalShell({
  open,
  onClose,
  labelledBy,
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
}) {
  const { setLocked } = useLenisScroll();
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    setLocked(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      setLocked(false);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, setLocked]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        tabIndex={-1}
        onClick={onClose}
        className="zb-backdrop-in absolute inset-0 h-full w-full cursor-default bg-black/75 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className="zb-dialog-in zb-no-scrollbar relative max-h-[calc(100vh-24px)] w-full max-w-md overflow-y-auto rounded-[28px] border border-white/[0.1] bg-[#0c0c10] p-6 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.95)]"
      >
        {children}
      </div>
    </div>
  );
}

/* ---------------- Auth modal ---------------- */

function AuthModal({
  open,
  initialMode,
  onClose,
  onAuthed,
}: {
  open: boolean;
  initialMode: "signin" | "signup";
  onClose: () => void;
  onAuthed: () => void;
}) {
  const { signIn, signUp, mode } = useAuth();
  const [tab, setTab] = useState<"signin" | "signup">(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTab(initialMode);
    setName("");
    setEmail("");
    setPassword("");
    setError(null);
    setNotice(null);
    setBusy(false);
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 80);
    return () => window.clearTimeout(t);
  }, [open, initialMode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    const result =
      tab === "signup"
        ? await signUp(name, email, password)
        : await signIn(email, password);
    setBusy(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (result.needsConfirmation) {
      setNotice(
        "Account created. Check your email to confirm it, then sign in here."
      );
      setTab("signin");
      return;
    }
    trackEvent(tab === "signup" ? "sign_up" : "login", { method: "email" });
    onAuthed();
  };

  return (
    <ModalShell open={open} onClose={onClose} labelledBy="auth-modal-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#FACC15] uppercase">
            Community
          </p>
          <h3
            id="auth-modal-title"
            className="mt-2 text-2xl font-semibold tracking-tight text-white"
          >
            {tab === "signup" ? "Create your account" : "Welcome back"}
          </h3>
          <p className="mt-1 text-[13px] text-[#8F8F98]">
            Sign in to add your project to the showcase.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Account"
        className="mt-5 grid grid-cols-2 gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] p-1"
      >
        {(["signin", "signup"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => {
              setTab(t);
              setError(null);
              setNotice(null);
            }}
            className={cn(
              "h-9 rounded-full text-[13px] font-semibold transition-colors duration-200",
              tab === t
                ? "bg-white text-[#08080a]"
                : "text-[#A1A1AA] hover:text-white"
            )}
          >
            {t === "signin" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        {tab === "signup" && (
          <label className="block">
            <span className="text-xs font-medium text-[#A1A1AA]">Your name</span>
            <input
              ref={tab === "signup" ? firstFieldRef : undefined}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Muneer Ali"
              autoComplete="name"
              className={inputClass}
            />
          </label>
        )}
        <label className="block">
          <span className="text-xs font-medium text-[#A1A1AA]">Email</span>
          <input
            ref={tab === "signin" ? firstFieldRef : undefined}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@college.edu"
            autoComplete="email"
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-[#A1A1AA]">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            autoComplete={tab === "signup" ? "new-password" : "current-password"}
            className={inputClass}
          />
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-[#F87171]/30 bg-[#F87171]/[0.08] px-3.5 py-2.5 text-[13px] text-[#FCA5A5]"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            role="status"
            className="rounded-xl border border-[#4ADE80]/30 bg-[#4ADE80]/[0.08] px-3.5 py-2.5 text-[13px] text-[#86EFAC]"
          >
            {notice}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FACC15] text-sm font-bold text-[#08080a] transition-colors duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          {tab === "signup" ? "Create account & continue" : "Sign in & continue"}
        </button>
      </form>

      {mode === "local" && (
        <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#8F8F98]">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
          Local demo mode: your account is stored only in this browser. Add
          Supabase keys to switch to real accounts.
        </p>
      )}
    </ModalShell>
  );
}

/* ---------------- Add project modal ---------------- */

function ProjectModal({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: ProjectInput) => Promise<{ error?: string }>;
}) {
  const [title, setTitle] = useState("");
  const [tagline, setTagline] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [stack, setStack] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTitle("");
    setTagline("");
    setRepoUrl("");
    setLiveUrl("");
    setStack("");
    setError(null);
    setBusy(false);
    const t = window.setTimeout(() => titleRef.current?.focus(), 80);
    return () => window.clearTimeout(t);
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    const result = await onSubmit({ title, tagline, repoUrl, liveUrl, stack });
    setBusy(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    onClose();
  };

  return (
    <ModalShell open={open} onClose={onClose} labelledBy="project-modal-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-[#FACC15] uppercase">
            Showcase
          </p>
          <h3
            id="project-modal-title"
            className="mt-2 text-2xl font-semibold tracking-tight text-white"
          >
            Add your project
          </h3>
          <p className="mt-1 text-[13px] text-[#8F8F98]">
            Shipped something with free tools? Show it off.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <label className="block">
          <span className="text-xs font-medium text-[#A1A1AA]">
            Project name
          </span>
          <input
            ref={titleRef}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Campus Notes"
            maxLength={60}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#A1A1AA]">
            One-line pitch
          </span>
          <textarea
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="Open-source notes app that syncs across your college Wi-Fi."
            rows={3}
            maxLength={160}
            className={cn(inputClass, "resize-none")}
          />
          <span className="mt-1 block text-right font-mono text-[10px] text-[#8F8F98]">
            {tagline.length}/160
          </span>
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-medium text-[#A1A1AA]">
              Repo URL
            </span>
            <input
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              placeholder="github.com/you/project"
              inputMode="url"
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-[#A1A1AA]">
              Live URL
            </span>
            <input
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="project.vercel.app"
              inputMode="url"
              className={inputClass}
            />
          </label>
        </div>
        <p className="-mt-2 text-[11px] text-[#8F8F98]">
          Add at least one link. Missing https:// is added for you.
        </p>

        <label className="block">
          <span className="text-xs font-medium text-[#A1A1AA]">
            Stack used
          </span>
          <input
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            placeholder="Next.js, Supabase, Tailwind CSS"
            className={inputClass}
          />
          <span className="mt-1 block text-[11px] text-[#8F8F98]">
            Comma separated, up to 6 tags.
          </span>
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-[#F87171]/30 bg-[#F87171]/[0.08] px-3.5 py-2.5 text-[13px] text-[#FCA5A5]"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#FACC15] text-sm font-bold text-[#08080a] transition-colors duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy && <Loader2 className="h-4 w-4 animate-spin" />}
          Publish project
        </button>
        <p className="text-center text-[11px] text-[#8F8F98]">
          Public on this site. You can delete it anytime.
        </p>
      </form>
    </ModalShell>
  );
}

/* ---------------- Showcase section ---------------- */

export function ProjectsShowcase() {
  const { user, loading: authLoading, mode, signOut } = useAuth();
  const [projects, setProjects] = useState<CommunityProject[]>(SEED_PROJECTS);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup");
  const [projectOpen, setProjectOpen] = useState(false);

  useEffect(() => {
    let active = true;

    if (mode === "supabase") {
      const supabase = getSupabaseClient();
      if (!supabase) {
        setProjectsLoading(false);
        return;
      }
      supabase
        .from("projects")
        .select("*")
        .order("created_at", { ascending: false })
        .then(({ data, error }) => {
          if (!active) return;
          if (!error && Array.isArray(data)) {
            setProjects((data as ProjectRow[]).map(mapRow));
          } else {
            setProjects(loadLocalProjects());
          }
          setProjectsLoading(false);
        });
    } else {
      setProjects(loadLocalProjects());
      setProjectsLoading(false);
    }

    return () => {
      active = false;
    };
  }, [mode]);

  const handleAddClick = () => {
    if (user) {
      setProjectOpen(true);
      return;
    }
    trackEvent("auth_prompt_open", { intent: "add_project" });
    setAuthMode("signup");
    setAuthOpen(true);
  };

  const handleAuthed = () => {
    setAuthOpen(false);
    setProjectOpen(true);
  };

  const handleCreateProject = async (
    input: ProjectInput
  ): Promise<{ error?: string }> => {
    if (!user) return { error: "Sign in first to add a project." };

    const title = input.title.trim();
    const tagline = input.tagline.trim();
    if (title.length < 3 || title.length > 60) {
      return { error: "Project name must be 3 to 60 characters." };
    }
    if (tagline.length < 10 || tagline.length > 160) {
      return { error: "Pitch must be 10 to 160 characters." };
    }

    const repoUrl = input.repoUrl.trim() ? normalizeUrl(input.repoUrl) : null;
    const liveUrl = input.liveUrl.trim() ? normalizeUrl(input.liveUrl) : null;
    if (input.repoUrl.trim() && !repoUrl) {
      return { error: "Repo URL looks invalid. Try github.com/you/repo." };
    }
    if (input.liveUrl.trim() && !liveUrl) {
      return { error: "Live URL looks invalid. Try yoursite.vercel.app." };
    }
    if (!repoUrl && !liveUrl) {
      return { error: "Add at least one link: repo URL or live URL." };
    }

    const stack = parseStackInput(input.stack);
    const authorName = user.name || user.email.split("@")[0] || "Builder";

    const limited = await checkClientRateLimit("project_submit");
    if (limited) return { error: limited };

    if (mode === "supabase") {
      const supabase = getSupabaseClient();
      if (!supabase) return { error: "Supabase is not configured." };
      const { data, error } = await supabase
        .from("projects")
        .insert({
          title,
          tagline,
          repo_url: repoUrl,
          live_url: liveUrl,
          stack,
          author_name: authorName,
          owner_id: user.id,
        })
        .select("*")
        .single();
      if (error) return { error: error.message };
      setProjects((prev) => [mapRow(data as ProjectRow), ...prev]);
      trackEvent("project_published", { stack_tags: stack.length });
      return {};
    }

    const project: CommunityProject = {
      id: `p-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      tagline,
      repoUrl: repoUrl ?? undefined,
      liveUrl: liveUrl ?? undefined,
      stack,
      authorName,
      ownerId: user.id,
      createdAt: new Date().toISOString(),
    };
    const next = [project, ...projects];
    setProjects(next);
    saveLocalProjects(next);
    trackEvent("project_published", { stack_tags: stack.length });
    return {};
  };

  const handleDelete = async (project: CommunityProject) => {
    if (!user || project.ownerId !== user.id || project.ownerId === "seed") {
      return;
    }
    if (!window.confirm(`Remove "${project.title}" from the showcase?`)) {
      return;
    }
    if (mode === "supabase") {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase
        .from("projects")
        .delete()
        .eq("id", project.id)
        .eq("owner_id", user.id);
      if (error) return;
    }
    const next = projects.filter((p) => p.id !== project.id);
    setProjects(next);
    if (mode === "local") saveLocalProjects(next);
    trackEvent("project_deleted");
  };

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-b border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#FACC15] uppercase">
              <Rocket className="h-4 w-4" />
              Community showcase
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Built for ₹0. Shipped by builders.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
              Projects students shipped with free and open-source tools. Sign in
              to add yours and show the stack you built it with.
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#8F8F98] uppercase">
              Email stays private · delete your project anytime
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {user ? (
              <>
                <div className="flex h-11 items-center gap-2.5 rounded-full border border-white/[0.1] bg-white/[0.03] pr-4 pl-1.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] font-mono text-[11px] font-bold text-[#08080a]">
                    {initials(user.name)}
                  </span>
                  <span className="leading-tight">
                    <span className="block max-w-[140px] truncate text-[12px] font-semibold text-white">
                      {user.name}
                    </span>
                    <span className="block max-w-[140px] truncate font-mono text-[10px] text-[#8F8F98]">
                      {user.email}
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAddClick}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors duration-300 hover:bg-white"
                >
                  <Plus className="h-4 w-4" />
                  Add project
                </button>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  aria-label="Sign out"
                  title="Sign out"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.1] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleAddClick}
                disabled={authLoading}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors duration-300 hover:bg-white disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5" />
                Add your project
                <span className="font-mono text-[10px] font-semibold opacity-70">
                  sign in
                </span>
              </button>
            )}
          </div>
        </div>

        {projectsLoading ? (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.02]"
              />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-white/[0.12] bg-[#0c0c0f] px-6 py-16 text-center">
            <p className="text-sm text-[#8F8F98]">
              No community projects yet. Be the first to add yours.
            </p>
            <button
              type="button"
              onClick={handleAddClick}
              className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-[#FACC15] px-5 text-sm font-bold text-[#08080a] transition-colors hover:bg-white"
            >
              <Plus className="h-4 w-4" />
              Add your project
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col rounded-3xl border border-white/[0.08] bg-[#0c0c0f] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FACC15]/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] uppercase",
                      project.featured
                        ? "border-[#FACC15]/30 bg-[#FACC15]/[0.08] text-[#FACC15]"
                        : "border-white/[0.08] text-[#8F8F98]"
                    )}
                  >
                    {project.featured ? "Featured" : "Community"}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#8F8F98]">
                      {formatDate(project.createdAt)}
                    </span>
                    {user &&
                      project.ownerId === user.id &&
                      project.ownerId !== "seed" && (
                        <button
                          type="button"
                          onClick={() => void handleDelete(project)}
                          aria-label={`Delete ${project.title}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] text-[#8F8F98] transition-colors hover:border-[#F87171]/50 hover:text-[#F87171]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#FACC15]">
                  {project.title}
                </h3>
                <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-[#8F8F98]">
                  {project.tagline}
                </p>

                {project.stack.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] font-mono text-[10px] font-bold text-white">
                      {initials(project.authorName)}
                    </span>
                    <span className="truncate text-[12px] text-[#A1A1AA]">
                      {project.authorName}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-xs font-semibold">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#FACC15] transition-colors hover:text-white"
                      >
                        Live
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white transition-colors hover:text-[#FACC15]"
                      >
                        Code
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
        onAuthed={handleAuthed}
      />
      {user && (
        <ProjectModal
          open={projectOpen}
          onClose={() => setProjectOpen(false)}
          onSubmit={handleCreateProject}
        />
      )}
    </section>
  );
}
