import type { Metadata, Viewport } from "next";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";
import "./globals.css";

export function generateMetadata(): Metadata {
  const branding = getWhiteLabelProductionBranding();
  const icon = branding.logoUrl ?? "/white-label-production-mark.svg";

  return {
    title: {
      default: branding.brandName,
      template: `%s | ${branding.brandName}`,
    },
    description: "Live broadcast viewing and production control.",
    applicationName: branding.brandName,
    manifest: "/manifest.webmanifest",
    icons: { icon, shortcut: icon, apple: icon },
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020305",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

