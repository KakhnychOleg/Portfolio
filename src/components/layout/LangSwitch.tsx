"use client";

import { usePathname } from "next/navigation";
import { type Locale, localeNames, locales, switchLocale } from "@/i18n/config";
import { LOCALE_COOKIE } from "@/i18n/detect";

/** Remembers the choice for a year, so the browser language never overrides it. */
function remember(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** EN / UA links to the same page in the other language. */
export function LangSwitch({
  locale,
  label,
  className = "lang",
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() ?? "/";
  return (
    <nav className={className} aria-label={label}>
      {locales.map((l) => (
        <a
          key={l}
          href={switchLocale(pathname, l)}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          onClick={() => remember(l)}
          title={localeNames[l].long}
        >
          {localeNames[l].short}
        </a>
      ))}
    </nav>
  );
}
