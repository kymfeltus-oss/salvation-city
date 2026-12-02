import { PRODUCTION_EVENT_ID } from "@/lib/production-console/event";

export type ProductionConsoleBranding = {
  brandName: string;
  brandMark: string;
  brandDescriptor: string;
  consoleTitle: string;
  consoleSubtitle: string;
  tagline: string;
  logoUrl: string | null;
  accentColor: string;
  secondaryColor: string;
  eventId: string;
};

export const OWNER_PRODUCTION_BRANDING: ProductionConsoleBranding = {
  brandName: "Salvation City",
  brandMark: "SC",
  brandDescriptor: "CHURCH",
  consoleTitle: "PRODUCTION CONTROL",
  consoleSubtitle: "LIVE OPERATIONS",
  tagline: "LIVE WORSHIP / PRODUCTION CONTROL / STREAM DELIVERY",
  logoUrl: null,
  accentColor: "#d4d4d8",
  secondaryColor: "#71717a",
  eventId: PRODUCTION_EVENT_ID,
};

function cleanText(value: string | undefined, fallback: string, maxLength: number): string {
  const cleaned = value
    ?.replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
  return cleaned || fallback;
}

function cleanHexColor(value: string | undefined, fallback: string): string {
  const candidate = value?.trim();
  return candidate && /^#[0-9a-f]{6}$/i.test(candidate) ? candidate : fallback;
}

function cleanLogoUrl(value: string | undefined): string | null {
  const candidate = value?.trim();
  if (!candidate) return null;

  if (candidate.startsWith("/") && !candidate.startsWith("//") && !candidate.includes("..")) {
    return candidate;
  }

  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function initials(value: string): string {
  const words = value.split(/\s+/).filter(Boolean);
  return (words.length > 1 ? `${words[0][0]}${words[1][0]}` : words[0]?.slice(0, 2) || "BS")
    .toUpperCase();
}

/** Server-side resolver. Only public, serializable presentation values are returned. */
export function getWhiteLabelProductionBranding(): ProductionConsoleBranding {
  const brandName = cleanText(
    process.env.NEXT_PUBLIC_PRODUCTION_BRAND_NAME,
    "Salvation City",
    64,
  );

  return {
    brandName,
    brandMark: cleanText(
      process.env.NEXT_PUBLIC_PRODUCTION_BRAND_MARK,
      initials(brandName),
      12,
    ).toUpperCase(),
    brandDescriptor: cleanText(
      process.env.NEXT_PUBLIC_PRODUCTION_BRAND_DESCRIPTOR,
      "CHURCH",
      24,
    ).toUpperCase(),
    consoleTitle: cleanText(
      process.env.NEXT_PUBLIC_PRODUCTION_CONSOLE_TITLE,
      "PRODUCTION CONTROL",
      48,
    ).toUpperCase(),
    consoleSubtitle: cleanText(
      process.env.NEXT_PUBLIC_PRODUCTION_CONSOLE_SUBTITLE,
      "LIVE OPERATIONS",
      48,
    ).toUpperCase(),
    tagline: cleanText(
      process.env.NEXT_PUBLIC_PRODUCTION_CONSOLE_TAGLINE,
      "LIVE CONTROL / AUDIO MONITOR / GRAPHICS PLAYBACK / STREAM DELIVERY",
      140,
    ).toUpperCase(),
    logoUrl: cleanLogoUrl(process.env.NEXT_PUBLIC_PRODUCTION_LOGO_URL),
    accentColor: cleanHexColor(process.env.NEXT_PUBLIC_PRODUCTION_ACCENT_COLOR, "#d4d4d8"),
    secondaryColor: cleanHexColor(
      process.env.NEXT_PUBLIC_PRODUCTION_SECONDARY_COLOR,
      "#71717a",
    ),
    eventId: PRODUCTION_EVENT_ID,
  };
}
