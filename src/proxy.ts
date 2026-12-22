import { NextResponse, type NextRequest } from "next/server";
import { BARE_HOST, SITE_HOST } from "@/config/site";

/**
 * Host handling (Next.js 16 renamed middleware.ts to proxy.ts).
 *
 * - Bare domain (example.com)  -> 301 to https://www.example.com, same path and query.
 * - Any host except the www domain (localhost, IP, staging, Easypanel preview URL)
 *   -> served normally, with `X-Robots-Tag: noindex, nofollow`.
 *
 * Behind a reverse proxy (Easypanel/Traefik), the public host arrives in
 * x-forwarded-host, so that header is read first.
 */
function requestHost(request: NextRequest): string {
  const raw = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  // x-forwarded-host can be a comma-separated list; the first entry is the client-facing host.
  return raw.split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
}

export function proxy(request: NextRequest) {
  const host = requestHost(request);

  // Guard: if SITE_URL has no "www.", BARE_HOST equals SITE_HOST and must not redirect to itself.
  if (host === BARE_HOST && BARE_HOST !== SITE_HOST) {
    const { pathname, search } = request.nextUrl;
    return NextResponse.redirect(`https://${SITE_HOST}${pathname}${search}`, 301);
  }

  const response = NextResponse.next();
  if (host !== SITE_HOST) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
