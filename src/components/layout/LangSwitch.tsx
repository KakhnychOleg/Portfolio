"use client";

import { usePathname } from "next/navigation";
import { type Locale, localeNames, locales, switchLocale } from "@/i18n/config";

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
          title={localeNames[l].long}
        >
          {localeNames[l].short}
        </a>
      ))}
    </nav>
  );
}
