import type { Metadata } from "next";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";

export function generateMetadata(): Metadata {
  const branding = getWhiteLabelProductionBranding();
  const icon = branding.logoUrl ?? "/white-label-production-mark.svg";

  return {
    title: `${branding.consoleTitle} | ${branding.brandName}`,
    description: branding.tagline,
    applicationName: branding.brandName,
    robots: { index: false, follow: false },
    icons: { icon, shortcut: icon, apple: icon },
    appleWebApp: {
      capable: true,
      statusBarStyle: "black-translucent",
      title: branding.brandName,
    },
  };
}

export default function ProductionStudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}

