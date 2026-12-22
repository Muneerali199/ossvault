export type ConsentChoice = "all" | "essential";

const COOKIE_NAME = "zb_cookie_consent";
const STORAGE_KEY = "zerobill_cookie_consent_v1";

export function getConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    /(?:^|;\s*)zb_cookie_consent=(all|essential)/
  );
  if (match) return match[1] as ConsentChoice;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "all" || stored === "essential") return stored;
  } catch {
    // storage blocked
  }
  return null;
}

export function setConsent(choice: ConsentChoice) {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=${choice}; path=/; max-age=${
    60 * 60 * 24 * 365
  }; SameSite=Lax`;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // storage blocked
  }
  window.dispatchEvent(
    new CustomEvent<ConsentChoice>("zb:consent-change", { detail: choice })
  );
}

export function canStorePreferences(): boolean {
  return getConsent() !== "essential";
}
