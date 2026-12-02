import { isAdminPrepAccessOverrideEmail } from "@/lib/access/admin-prep-override";
import { getUserFromSession } from "@/lib/auth/session";

export type OwnerAuthSuccess = {
  ok: true;
  userId: string;
  email: string;
};

export type OwnerAuthFailure = {
  ok: false;
  status: 401 | 403;
  message: string;
};

export type OwnerAuthResult = OwnerAuthSuccess | OwnerAuthFailure;

/** Server-only — gates /api/owner/* and /owner/* surfaces. */
export async function requireOwnerUser(): Promise<OwnerAuthResult> {
  const user = await getUserFromSession();
  if (!user) {
    return { ok: false, status: 401, message: "Sign in is required." };
  }

  const email = user.email?.trim().toLowerCase() ?? "";
  if (!email || !isAdminPrepAccessOverrideEmail(email)) {
    return {
      ok: false,
      status: 403,
      message: "Production access is not authorized for this account.",
    };
  }

  return { ok: true, userId: user.id, email };
}
