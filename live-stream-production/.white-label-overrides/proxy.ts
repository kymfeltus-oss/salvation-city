import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { isE2EBypassEnabled } from "@/lib/access/e2e-bypass";
import { getSupabaseAnonKey, getSupabaseUrl } from "@/lib/supabase/env";

const AUTH_TIMEOUT_MS = 2_500;

async function getAuthUser(
  supabase: ReturnType<typeof createServerClient>,
): Promise<User | null> {
  try {
    const result = await Promise.race([
      supabase.auth.getUser(),
      new Promise<never>((_, reject) => {
        setTimeout(() => reject(new Error("Authentication timed out.")), AUTH_TIMEOUT_MS);
      }),
    ]);
    return result.data.user;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isStudioLogin = pathname === "/studio/login";
  const isStudio = pathname === "/studio" || pathname.startsWith("/studio/");

  if (!isStudio || isStudioLogin || isE2EBypassEnabled()) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request: { headers: request.headers } });
  const supabase = createServerClient(getSupabaseUrl(), getSupabaseAnonKey(), {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request: { headers: request.headers } });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const user = await getAuthUser(supabase);
  if (user) return response;

  const redirectUrl = new URL("/studio/login", request.url);
  redirectUrl.searchParams.set("next", `${pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(redirectUrl);
}

export const config = {
  matcher: ["/studio", "/studio/:path*"],
};

