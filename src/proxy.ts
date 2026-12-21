import { type NextRequest, NextResponse } from "next/server";
import { defaultLocale, localeFromPrefix, localeNames, localePath, locales } from "@/i18n/config";
import { LOCALE_COOKIE, shouldOpenUkrainian } from "@/i18n/detect";

/**
 * Public URLs → internal [lang] routes:
 *   /work        → /en/work   (rewrite; English has no prefix)
 *   /ua/work     → /uk/work   (rewrite; the prefix differs from the language code)
 * Internal or old addresses redirect to the one canonical public URL:
 *   /en/work → /work,  /uk/work → /ua/work
 * A first visit to an English URL opens in Ukrainian when that is the browser's language.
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

  const { headers, cookies } = request;
  if (
    shouldOpenUkrainian({
      acceptLanguage: headers.get("accept-language"),
      saved: cookies.get(LOCALE_COOKIE)?.value,
      fetchSite: headers.get("sec-fetch-site"),
    })
  ) {
    const url = request.nextUrl.clone();
    url.pathname = localePath("uk", pathname);
    // Temporary and uncached: the answer depends on the visitor, not on the URL.
    const response = NextResponse.redirect(url, 307);
    response.headers.set("Cache-Control", "private, no-store");
    response.headers.set("Vary", "Accept-Language, Cookie, Sec-Fetch-Site");
    return response;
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
