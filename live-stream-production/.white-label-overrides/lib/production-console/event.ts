const FALLBACK_PRODUCTION_EVENT_ID = "salvation-city";

function normalizeEventId(value: string | undefined): string {
  const normalized = value?.trim().toLowerCase();
  if (!normalized || !/^[a-z0-9][a-z0-9_-]{1,62}$/.test(normalized)) {
    return FALLBACK_PRODUCTION_EVENT_ID;
  }
  return normalized;
}

/** Shared data partition for this white-label broadcast deployment. */
export const PRODUCTION_EVENT_ID = normalizeEventId(
  process.env.NEXT_PUBLIC_PRODUCTION_EVENT_ID,
);
