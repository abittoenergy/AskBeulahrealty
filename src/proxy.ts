import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { REF_COOKIE, REF_COOKIE_MAX_AGE } from "@/lib/constants";

const SESSION_COOKIE = "ab_session";

// Pages under /portal and /admin that are reachable without signing in.
const PUBLIC_AUTH_PATHS = new Set([
  "/portal/login",
  "/portal/register",
  "/portal/forgot-password",
  "/portal/reset-password",
  "/portal/verify-email",
  "/portal/resend-verification",
  "/admin/login",
]);

/**
 * Optimistic checks only. This keeps signed-out visitors away from private pages and
 * remembers referral links. Real authorisation always happens next to the data
 * (see src/lib/auth/dal.ts), so a forged cookie gets nowhere.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  const isPrivate =
    (pathname === "/portal" || pathname.startsWith("/portal/") ||
      pathname === "/admin" || pathname.startsWith("/admin/")) &&
    !PUBLIC_AUTH_PATHS.has(pathname);

  if (isPrivate && !request.cookies.has(SESSION_COOKIE)) {
    const login = pathname.startsWith("/admin") ? "/admin/login" : "/portal/login";
    return NextResponse.redirect(new URL(login, request.url));
  }

  const response = NextResponse.next();

  const ref = searchParams.get("ref")?.toUpperCase();
  if (ref && /^[A-Z0-9]{4,12}$/.test(ref)) {
    response.cookies.set(REF_COOKIE, ref, {
      maxAge: REF_COOKIE_MAX_AGE,
      sameSite: "lax",
      path: "/",
    });
  }
  return response;
}

export const config = {
  matcher: [
    "/portal/:path*",
    "/admin/:path*",
    { source: "/", has: [{ type: "query", key: "ref" }] },
  ],
};
