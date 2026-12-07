"use client";

import { usePathname } from "next/navigation";
import { Arrow } from "@/components/ui/Icons";
import { type Locale, localeOfPath, localePath } from "@/i18n/config";

// not-found gets no params, so the locale comes from the URL. Kept tiny to stay out of the bundle.
const copy: Record<Locale, { title: string; text: string; home: string; work: string }> = {
  en: {
    title: "This page doesn't exist",
    text: "The link may be old or mistyped. Start from the home page or see my work.",
    home: "Home page",
    work: "Work",
  },
  uk: {
    title: "Такої сторінки немає",
    text: "Посилання могло застаріти або містити помилку. Почніть з головної або перегляньте мої роботи.",
    home: "Головна",
    work: "Роботи",
  },
};

export default function NotFound() {
  const locale: Locale = localeOfPath(usePathname() ?? "/");
  const t = copy[locale];
  return (
    <main id="top" className="sec wrap not-found" data-okbot-spot>
      <p className="label">404</p>
      <h1 className="page-title">{t.title}</h1>
      <p className="lead">{t.text}</p>
      <div className="hero-cta">
        <a className="btn btn-accent" href={localePath(locale, "/")}>
          {t.home} <Arrow />
        </a>
        <a className="btn btn-ghost" href={localePath(locale, "/work")}>
          {t.work} <Arrow />
        </a>
      </div>
    </main>
  );
}
