import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isAdminPrepAccessOverrideEmail } from "@/lib/access/admin-prep-override";
import { LOGIN_ENABLED } from "@/lib/auth/login-enabled";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (/^\/countdown/i.test(pathname)) {
    const normalized = pathname.replace(/^\/countdown/i, "/countdown");
    if (normalized !== pathname) {
      const url = request.nextUrl.clone();
      url.pathname = normalized;
      return NextResponse.redirect(url, 308);
    }
  }

  const isDashboard = pathname === "/dashboard" || pathname.startsWith("/dashboard/");
  const isStudio = pathname === "/studio" || pathname.startsWith("/studio/");
  const isStudioLogin = pathname === "/studio/login";

  if (!LOGIN_ENABLED && isDashboard) {
    return NextResponse.next();
  }

  if (!isDashboard && (!isStudio || isStudioLogin)) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });
  let authenticatedButUnauthorized = false;

  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !anonKey) throw new Error("Supabase auth is not configured.");

    const supabase = createServerClient(url, anonKey, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    });

    const { data } = await supabase.auth.getUser();
    const email = data.user?.email?.trim().toLowerCase();
    if (data.user && email && isAdminPrepAccessOverrideEmail(email)) {
      return response;
    }
    authenticatedButUnauthorized = !!data.user;
  } catch {
    // The protected surface remains closed when authentication is unavailable.
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = isStudio ? "/studio/login" : "/login";
  loginUrl.search = "";
  loginUrl.searchParams.set("next", pathname);
  if (authenticatedButUnauthorized && isDashboard) {
    loginUrl.searchParams.set("error", "unauthorized");
  }
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: [
    "/countdown",
    "/countdown/:path*",
    "/COUNTDOWN",
    "/COUNTDOWN/:path*",
    "/dashboard",
    "/dashboard/:path*",
    "/attendee-dashboard",
    "/experience",
    "/experience/:path*",
    "/owner",
    "/owner/:path*",
    "/studio",
    "/studio/:path*",
  ],
};
