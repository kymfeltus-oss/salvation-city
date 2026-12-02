import { redirect } from "next/navigation";
import ProductionCockpitClient from "@/components/owner/ProductionCockpitClient";
import { requireOwnerUser } from "@/lib/owner/auth";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";

export const dynamic = "force-dynamic";

export default async function StudioBroadcastPage() {
  const auth = await requireOwnerUser();
  if (!auth.ok) {
    const params = new URLSearchParams({ next: "/studio/broadcast" });
    if ("status" in auth && auth.status === 403) {
      params.set("error", "Production access is not authorized for this account.");
    }
    redirect(`/studio/login?${params.toString()}`);
  }

  return <ProductionCockpitClient branding={getWhiteLabelProductionBranding()} standalone />;
}
