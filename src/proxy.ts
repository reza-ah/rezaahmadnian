import { NextResponse, type NextRequest } from "next/server";

import { defaultLocale, isLocale, localeCookie } from "@/lib/types";

/**
 * Locale-less URLs (shared or typed without /fa or /en) redirect to the
 * visitor's remembered language, defaulting to Persian:
 *   /works          -> /fa/works
 *   /works/eagle    -> /fa/works/eagle
 *   /about          -> /fa/about
 *   /journal        -> /fa/journal
 *   /journal/post   -> /fa/journal/post
 *   /contact        -> /fa#contact
 */
export function proxy(request: NextRequest) {
  const remembered = request.cookies.get(localeCookie)?.value ?? "";
  const locale = isLocale(remembered) ? remembered : defaultLocale;
  const { pathname, search } = request.nextUrl;

  const target =
    pathname === "/contact"
      ? `/${locale}${search}#contact`
      : `/${locale}${pathname}${search}`;

  return NextResponse.redirect(new URL(target, request.url));
}

export const config = {
  matcher: [
    "/works",
    "/works/:path*",
    "/about",
    "/contact",
    "/journal",
    "/journal/:path*",
  ],
};
