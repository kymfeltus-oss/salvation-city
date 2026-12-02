/** Neutral fallback assets for unconfigured deployments. */

export const EXPERIENCE_BRAND_ASSETS = {
  lockup: "/white-label-production-mark.svg",
  wordmark: "/white-label-production-mark.svg",
  logo: "/white-label-production-mark.svg",
  emblem: "/white-label-production-mark.svg",
  countdownFrame: "/white-label-production-mark.svg",
  hallelujahCover: "/white-label-production-mark.svg",
} as const;

export type ExperienceBrandAssetKey = keyof typeof EXPERIENCE_BRAND_ASSETS;
