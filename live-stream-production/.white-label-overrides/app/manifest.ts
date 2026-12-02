import type { MetadataRoute } from "next";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";

export default function manifest(): MetadataRoute.Manifest {
  const branding = getWhiteLabelProductionBranding();

  return {
    name: branding.brandName,
    short_name: branding.brandName.slice(0, 24),
    description: "Live broadcast viewing and production control.",
    start_url: "/live",
    scope: "/",
    display: "standalone",
    background_color: "#020305",
    theme_color: branding.accentColor,
    icons: [
      {
        src: branding.logoUrl ?? "/white-label-production-mark.svg",
        sizes: "any",
        type: branding.logoUrl?.endsWith(".png") ? "image/png" : "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}

