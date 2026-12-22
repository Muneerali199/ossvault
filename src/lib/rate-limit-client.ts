export type ClientRateLimitAction = "project_submit" | "auth_attempt";

export async function checkClientRateLimit(
  action: ClientRateLimitAction
): Promise<string | null> {
  try {
    const res = await fetch("/api/rate-limit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (res.status === 429) {
      const data = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      return (
        data?.error ??
        "Too many requests. Please wait a moment and try again."
      );
    }
  } catch {
    // Network hiccup or static hosting: fail open, never block the user.
  }
  return null;
}
