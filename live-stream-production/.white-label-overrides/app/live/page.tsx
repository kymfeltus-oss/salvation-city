import type { Metadata } from "next";
import PublicLiveExperience from "@/components/production-console/PublicLiveExperience";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return {
    title: "Live",
    description: "Watch the live broadcast.",
  };
}

export default function PublicLivePage() {
  return <PublicLiveExperience branding={getWhiteLabelProductionBranding()} />;
}

