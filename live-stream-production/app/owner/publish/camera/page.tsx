import { redirect } from "next/navigation";
import OwnerCameraPageClient from "@/components/owner/OwnerCameraPageClient";
import { buildTeamGateUrl } from "@/lib/auth/routing";
import { requireOwnerUser } from "@/lib/owner/auth";

export const dynamic = "force-dynamic";

export default async function OwnerPublishCameraPage() {
  const auth = await requireOwnerUser();
  if (!auth.ok) {
    redirect(buildTeamGateUrl("/owner/publish/camera"));
  }

  return <OwnerCameraPageClient />;
}
