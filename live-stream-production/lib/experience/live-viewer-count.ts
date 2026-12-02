const PRODUCTION_EVENT_ID = (process.env.NEXT_PUBLIC_PRODUCTION_EVENT_ID ?? "salvation-city")
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9_-]/g, "-");

/** Keep attendee presence isolated if the Supabase project hosts multiple events. */
export const LIVE_VIEWER_PRESENCE_CHANNEL = `live-viewer-presence-${PRODUCTION_EVENT_ID || "salvation-city"}`;

export function applyLiveViewerDisplayBuffer(
  actualCount: number,
  displayBuffer = 0,
): number {
  void displayBuffer;
  const safeActual = Number.isFinite(actualCount) ? Math.max(0, actualCount) : 0;
  return Math.round(safeActual);
}

/** Compatibility helper retained for existing imports; real counts have no synthetic buffer. */
export function nextLiveViewerDisplayBuffer(
  currentBuffer: number,
  actualCount: number,
  random: () => number = Math.random,
): number {
  void currentBuffer;
  void actualCount;
  void random;
  return 0;
}

export function formatLiveViewerCount(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (count >= 10_000) {
    return `${Math.round(count / 1_000)}K`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  }
  return count.toLocaleString();
}

const PRESENCE_SESSION_KEY = "live_viewer_presence_key";

/** Stable anonymous key when the viewer has no Supabase user id. */
export function resolveLiveViewerPresenceKey(userId: string | null): string {
  if (userId) return userId;

  if (typeof window === "undefined") {
    return "anonymous";
  }

  const existing = sessionStorage.getItem(PRESENCE_SESSION_KEY);
  if (existing) return existing;

  const created =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? `anon_${crypto.randomUUID()}`
      : `anon_${Date.now().toString(36)}`;

  sessionStorage.setItem(PRESENCE_SESSION_KEY, created);
  return created;
}

export function countLiveViewerPresence(
  presenceState: Record<string, unknown[]>,
): number {
  return Object.keys(presenceState).length;
}
