import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, localeFromPrefix, localeNames, locales } from "@/i18n/config";

/**
 * Public URLs → internal [lang] routes:
 *   /work        → /en/work   (rewrite; English has no prefix)
 *   /ua/work     → /uk/work   (rewrite; the prefix differs from the language code)
 * Internal or old addresses redirect to the one canonical public URL:
 *   /en/work → /work,  /uk/work → /ua/work
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const [, first = "", ...rest] = pathname.split("/");
  const tail = rest.length ? `/${rest.join("/")}` : "";

  const byPrefix = localeFromPrefix(first);
  if (byPrefix) return rewrite(request, `/${byPrefix}${tail}`);

  const byCode = locales.find((l) => l === first);
  if (byCode) {
    const url = request.nextUrl.clone();
    const prefix = localeNames[byCode].prefix;
    url.pathname = prefix ? `/${prefix}${tail}` : tail || "/";
    return NextResponse.redirect(url, 308);
  }

  return rewrite(request, `/${defaultLocale}${pathname === "/" ? "" : pathname}`);
}

function rewrite(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, the API, metadata files and anything with a file extension.
  matcher: [
    // Skip internal locale paths (/en, /uk). The proxy rewrites public URLs onto them, and
    // this proxy runs again on that rewrite. Redirecting there would send the browser in a loop.
    "/((?!_next|api|images|icon|sitemap|robots|en(?:/|$)|uk(?:/|$)|.*opengraph-image|.*twitter-image|.*\\.[\\w]+$).*)",
  ],
};
