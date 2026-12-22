"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { checkClientRateLimit } from "@/lib/rate-limit-client";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

interface AuthResult {
  error?: string;
  needsConfirmation?: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  mode: "supabase" | "local";
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  mode: "local",
  signIn: async () => ({ error: "Auth not ready" }),
  signUp: async () => ({ error: "Auth not ready" }),
  signOut: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

const USERS_KEY = "zerobill_local_users_v1";
const SESSION_KEY = "zerobill_local_session_v1";
const AUTH_COOKIE = "zb_auth";

interface LocalUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

function readLocalUsers(): LocalUser[] {
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as LocalUser[]) : [];
  } catch {
    return [];
  }
}

function writeLocalUsers(users: LocalUser[]) {
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // storage blocked
  }
}

function writeAuthCookie(active: boolean) {
  if (typeof document === "undefined") return;
  document.cookie = active
    ? `${AUTH_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`
    : `${AUTH_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
}

async function hashPassword(email: string, password: string): Promise<string> {
  const input = `zerobill::${email.toLowerCase()}::${password}`;
  const data = new TextEncoder().encode(input);
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  let hash = 5381;
  for (const byte of data) hash = ((hash << 5) + hash + byte) | 0;
  return `fallback-${hash >>> 0}`;
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function nameFromEmail(email: string) {
  return email.split("@")[0] || "Builder";
}

function persistLocalSession(user: AuthUser) {
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // storage blocked
  }
  writeAuthCookie(true);
}

function clearLocalSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY);
  } catch {
    // storage blocked
  }
  writeAuthCookie(false);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const mode: "supabase" | "local" = isSupabaseConfigured
    ? "supabase"
    : "local";
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (mode === "supabase") {
      const supabase = getSupabaseClient();
      if (!supabase) {
        setLoading(false);
        return;
      }
      let active = true;

      supabase.auth.getSession().then(({ data }) => {
        if (!active) return;
        const sessionUser = data.session?.user;
        if (sessionUser) {
          const metaName =
            (sessionUser.user_metadata?.full_name as string | undefined) ||
            (sessionUser.user_metadata?.name as string | undefined);
          setUser({
            id: sessionUser.id,
            email: sessionUser.email ?? "",
            name: metaName?.trim() || nameFromEmail(sessionUser.email ?? ""),
          });
        }
        setLoading(false);
      });

      const { data: sub } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          const sessionUser = session?.user;
          if (sessionUser) {
            const metaName =
              (sessionUser.user_metadata?.full_name as string | undefined) ||
              (sessionUser.user_metadata?.name as string | undefined);
            setUser({
              id: sessionUser.id,
              email: sessionUser.email ?? "",
              name: metaName?.trim() || nameFromEmail(sessionUser.email ?? ""),
            });
          } else {
            setUser(null);
          }
          setLoading(false);
        }
      );

      return () => {
        active = false;
        sub.subscription.unsubscribe();
      };
    }

    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AuthUser;
        if (parsed?.id && parsed?.email) {
          setUser(parsed);
          writeAuthCookie(true);
        }
      }
    } catch {
      // storage blocked
    }
    setLoading(false);
  }, [mode]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      const cleanEmail = email.trim().toLowerCase();
      if (!isValidEmail(cleanEmail)) {
        return { error: "Enter a valid email address." };
      }
      if (password.length < 6) {
        return { error: "Password must be at least 6 characters." };
      }

      const limited = await checkClientRateLimit("auth_attempt");
      if (limited) return { error: limited };

      if (mode === "supabase") {
        const supabase = getSupabaseClient();
        if (!supabase) return { error: "Supabase is not configured." };
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error) return { error: error.message };
        const sessionUser = data.user;
        if (sessionUser) {
          const metaName =
            (sessionUser.user_metadata?.full_name as string | undefined) ||
            (sessionUser.user_metadata?.name as string | undefined);
          setUser({
            id: sessionUser.id,
            email: sessionUser.email ?? cleanEmail,
            name: metaName?.trim() || nameFromEmail(cleanEmail),
          });
        }
        return {};
      }

      const users = readLocalUsers();
      const existing = users.find((u) => u.email === cleanEmail);
      if (!existing) {
        return { error: "No account with this email. Create one instead." };
      }
      const hash = await hashPassword(cleanEmail, password);
      if (hash !== existing.passwordHash) {
        return { error: "Wrong password. Try again." };
      }
      const nextUser: AuthUser = {
        id: existing.id,
        email: existing.email,
        name: existing.name,
      };
      persistLocalSession(nextUser);
      setUser(nextUser);
      return {};
    },
    [mode]
  );

  const signUp = useCallback(
    async (
      name: string,
      email: string,
      password: string
    ): Promise<AuthResult> => {
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();
      if (cleanName.length < 2) {
        return { error: "Tell us your name (at least 2 characters)." };
      }
      if (!isValidEmail(cleanEmail)) {
        return { error: "Enter a valid email address." };
      }
      if (password.length < 6) {
        return { error: "Password must be at least 6 characters." };
      }

      const limited = await checkClientRateLimit("auth_attempt");
      if (limited) return { error: limited };

      if (mode === "supabase") {
        const supabase = getSupabaseClient();
        if (!supabase) return { error: "Supabase is not configured." };
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: cleanName } },
        });
        if (error) return { error: error.message };
        if (!data.session) {
          return { needsConfirmation: true };
        }
        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email ?? cleanEmail,
            name: cleanName,
          });
        }
        return {};
      }

      const users = readLocalUsers();
      if (users.some((u) => u.email === cleanEmail)) {
        return { error: "Account already exists. Sign in instead." };
      }
      const passwordHash = await hashPassword(cleanEmail, password);
      const id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `u-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const newUser: LocalUser = {
        id,
        name: cleanName,
        email: cleanEmail,
        passwordHash,
        createdAt: new Date().toISOString(),
      };
      writeLocalUsers([...users, newUser]);
      const nextUser: AuthUser = { id, email: cleanEmail, name: cleanName };
      persistLocalSession(nextUser);
      setUser(nextUser);
      return {};
    },
    [mode]
  );

  const signOut = useCallback(async () => {
    if (mode === "supabase") {
      const supabase = getSupabaseClient();
      await supabase?.auth.signOut();
    }
    clearLocalSession();
    setUser(null);
  }, [mode]);

  const value = useMemo(
    () => ({ user, loading, mode, signIn, signUp, signOut }),
    [user, loading, mode, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
