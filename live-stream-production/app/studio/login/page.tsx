import { redirect } from "next/navigation";
import ProductionConsoleLoginClient from "@/components/production-console/ProductionConsoleLoginClient";
import { requireOwnerUser } from "@/lib/owner/auth";
import { getWhiteLabelProductionBranding } from "@/lib/production-console/branding";

type ProductionConsoleLoginPageProps = {
  searchParams: Promise<{ next?: string; error?: string }>;
};

function safeStudioPath(value: string | undefined): string {
  if (!value || (value !== "/studio" && !value.startsWith("/studio/"))) return "/studio";
  return value;
}

export default async function ProductionConsoleLoginPage({
  searchParams,
}: ProductionConsoleLoginPageProps) {
  const params = await searchParams;
  const nextPath = safeStudioPath(params.next);
  const auth = await requireOwnerUser();

  if (auth.ok) {
    redirect(nextPath);
  }

  const authError =
    params.error === "Production access is not authorized for this account."
      ? params.error
      : null;

  return (
    <ProductionConsoleLoginClient
      branding={getWhiteLabelProductionBranding()}
      nextPath={nextPath}
      authError={authError}
    />
  );
}
