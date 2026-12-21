import { type Locale, defaultLocale, isLocale } from "./config";

/** Remembers the language chosen in the switcher, so detection never overrides it. */
export const LOCALE_COOKIE = "lang";

/**
 * Language for a first visit. Ukrainian only when it is the browser's top preference;
 * Russian, any other language, bots and missing headers get English.
 */
export function preferredLocale(acceptLanguage: string | null): Locale {
  let top = "";
  let best = 0;
  for (const part of (acceptLanguage ?? "").split(",")) {
    const [tag = "", ...params] = part.trim().toLowerCase().split(";");
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const weight = q ? Number(q.slice(2)) : 1;
    if (tag && weight > best) {
      best = weight;
      top = tag;
    }
  }
  return top.split("-")[0] === "uk" ? "uk" : defaultLocale;
}

/** Whether a request for an English URL should be sent to its Ukrainian version. */
export function shouldOpenUkrainian({
  acceptLanguage,
  saved,
  fetchSite,
}: {
  acceptLanguage: string | null;
  saved: string | undefined;
  /** Sec-Fetch-Site: "same-origin" is a click inside the site, including the EN switch. */
  fetchSite: string | null;
}): boolean {
  if (fetchSite === "same-origin") return false;
  if (saved && isLocale(saved)) return saved === "uk";
  return preferredLocale(acceptLanguage) === "uk";
}
