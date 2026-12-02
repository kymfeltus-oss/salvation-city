/** Neutral application design tokens (source of truth). */

export const BRAND_COLORS = {
  black: "#09090B",
  blackDeep: "#09090B",
  panel: "#18181B",
  blue: "#D4D4D8",
  purple: "#A1A1AA",
  pink: "#E4E4E7",
  /** @deprecated Use purple — kept for legacy class mappings */
  indigo: "#71717A",
  white: "#FFFFFF",
  muted: "rgba(255,255,255,0.68)",
  border: "rgba(255,255,255,0.08)",
} as const;

export const BRAND_GRADIENTS = {
  brand: "linear-gradient(90deg, #F4F4F5 0%, #D4D4D8 50%, #A1A1AA 100%)",
  brandSoft:
    "linear-gradient(90deg, rgba(244,244,245,0.2) 0%, rgba(161,161,170,0.2) 100%)",
  ring: "linear-gradient(90deg, #F4F4F5 0%, #D4D4D8 50%, #A1A1AA 100%)",
} as const;

export const BRAND_TYPOGRAPHY = {
  lockup: {
    fontFamily: "var(--font-headline)",
    fontWeight: 400,
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
  },
  byline: {
    fontFamily: "var(--font-ui)",
    fontWeight: 300,
    letterSpacing: "0.12em",
  },
  tagline: {
    fontFamily: "var(--font-ui)",
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase" as const,
  },
  enter: {
    fontFamily: "var(--font-ui)",
    fontWeight: 500,
    letterSpacing: "0.10em",
    textTransform: "uppercase" as const,
  },
} as const;

export const BRAND_FONTS = {
  headline: "var(--font-headline)",
  ui: "var(--font-ui)",
  body: "var(--font-body)",
  cardTitle: "var(--font-card-title)",
} as const;

export const BRAND_SHADOWS = {
  glowBlue: "0 0 18px rgba(244,244,245,0.18)",
  glowPurple: "0 0 18px rgba(212,212,216,0.16)",
  glowPink: "0 0 18px rgba(228,228,231,0.16)",
  neonBlue: "0 0 18px rgba(244,244,245,0.18)",
  neonPink: "0 0 18px rgba(228,228,231,0.16)",
  neonPurple: "0 0 18px rgba(212,212,216,0.16)",
  neonDual: "0 0 20px rgba(244,244,245,0.2)",
  pillCta: "0 0 18px rgba(244,244,245,0.18)",
  panel: "0 0 34px rgba(0,0,0,0.45)",
} as const;

export type BrandColorKey = keyof typeof BRAND_COLORS;
