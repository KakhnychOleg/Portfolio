export const locales = ["en", "uk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/**
 * `Locale` is the language code (html lang, hreflang: "uk" is Ukrainian). `prefix` is the URL
 * segment people see: Ukrainian pages live under /ua, the customary choice for Ukrainian sites.
 */
export const localeNames: Record<
  Locale,
  { short: string; long: string; og: string; prefix: string }
> = {
  en: { short: "EN", long: "English", og: "en_US", prefix: "" },
  uk: { short: "UA", long: "Українська", og: "uk_UA", prefix: "ua" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** The locale whose URL prefix is `segment` ("ua" → "uk"), if any. */
export function localeFromPrefix(segment: string): Locale | undefined {
  return locales.find((l) => localeNames[l].prefix && localeNames[l].prefix === segment);
}

/** English lives at the root, other locales under their prefix: /services → /ua/services. */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  const prefix = localeNames[locale].prefix;
  if (!prefix) return clean;
  return clean === "/" ? `/${prefix}` : `/${prefix}${clean}`;
}

/**
 * The same page in another locale. Accepts public URLs (/ua/...) and internal route paths
 * (/en/..., /uk/...), so it works whichever one the router reports.
 */
export function switchLocale(pathname: string, target: Locale): string {
  const parts = pathname.split("/");
  const first = parts[1] ?? "";
  const prefixed = isLocale(first) || localeFromPrefix(first) !== undefined;
  const rest = prefixed ? `/${parts.slice(2).join("/")}` : pathname;
  return localePath(target, rest === "" ? "/" : rest);
}

/** Locale of a public or internal pathname. */
export function localeOfPath(pathname: string): Locale {
  const first = pathname.split("/")[1] ?? "";
  return localeFromPrefix(first) ?? (isLocale(first) ? first : defaultLocale);
}
