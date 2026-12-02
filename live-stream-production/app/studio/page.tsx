import { redirect } from "next/navigation";
import ProductionCockpitClient from "@/components/owner/ProductionCockpitClient";
import { requireOwnerUser } from "@/lib/owner/auth";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";

export const dynamic = "force-dynamic";

export default async function WhiteLabelProductionStudioPage() {
  const auth = await requireOwnerUser();
  if (!auth.ok) {
    const error =
      "status" in auth && auth.status === 403
        ? "Production access is not authorized for this account."
        : "";
    const params = new URLSearchParams({ next: "/studio" });
    if (error) params.set("error", error);
    redirect(`/studio/login?${params.toString()}`);
  }

  return (
    <ProductionCockpitClient
      branding={getWhiteLabelProductionBranding()}
      standalone
    />
  );
}
