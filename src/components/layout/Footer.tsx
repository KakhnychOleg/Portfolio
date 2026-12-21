import { ArrowUp } from "lucide-react";
import { ChannelIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { channels } from "@/content/channels";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { type Content, expertiseList } from "@/i18n/content";
import { fmt } from "@/lib/format";
import { pickCases, workSlug } from "@/lib/works";
import { Logo } from "./Logo";

const UNITED24 = "https://u24.gov.ua/";
const link = "inline-block py-1 no-underline text-white/70 transition-colors hover:text-white";

/** Site footer: the direct contacts in large type first, then the map of the site. */
export function Footer({ content }: { content: Content }) {
  const { t, href } = content;
  const columns = [
    {
      title: t.footer.expertise,
      links: expertiseList(content).map((x) => ({ href: x.href, label: x.name })),
    },
    {
      title: t.footer.work,
      links: pickCases(works).map((w) => ({ href: href(`/work/${workSlug(w)}`), label: w.name })),
    },
    {
      title: t.footer.pages,
      links: [
        { href: href("/about"), label: t.nav.about },
        { href: href("/work"), label: t.nav.work },
        { href: href("/expertise"), label: t.ui.allExpertise },
        { href: href("/process"), label: t.nav.process },
        { href: href("/faq"), label: t.nav.faq },
        { href: href("/contact"), label: t.nav.contact },
      ],
    },
  ];
  return (
    <footer className="site-footer dark">
      <div className="wrap pt-16 pb-8 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Logo label={t.ui.logoHome} href={href("/")} />
            <p className="mt-5 max-w-[30em] text-lg leading-[1.5] text-white/70">
              {t.footer.about}
            </p>
          </div>
          <address className="grid gap-1 not-italic lg:justify-items-end">
            <a
              className="text-[clamp(1.25rem,3vw,2.25rem)] font-bold tracking-[-0.04em] break-all no-underline decoration-2 underline-offset-8 hover:underline"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            <a
              className="text-[clamp(1.25rem,3vw,2.25rem)] font-bold tracking-[-0.04em] no-underline decoration-2 underline-offset-8 hover:underline"
              href={`tel:${site.phone}`}
            >
              {site.phoneDisplay}
            </a>
          </address>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-0 border-t border-solid border-white/15 pt-10 md:mt-20 md:pt-12 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
          {columns.map((column, i) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className={i === 0 ? "col-span-2 lg:col-span-1" : undefined}
            >
              <h2 className="mb-3 text-base font-bold">{column.title}</h2>
              <ul className={`list-none gap-x-6 p-0 ${i === 0 ? "sm:columns-2" : ""}`}>
                {column.links.map((l) => (
                  <li key={l.href} className="break-inside-avoid leading-snug">
                    <a className={link} href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:col-span-1">
            <h2 className="mb-3 text-base font-bold">{t.footer.contact}</h2>
            <ul className="flex list-none flex-wrap gap-2 p-0 lg:grid lg:grid-cols-3">
              {channels
                .filter((c) => c.id !== "ml" && c.id !== "ph")
                .map((c) => (
                  <li key={c.id}>
                    <a href={c.href} aria-label={t.channels[c.id]}>
                      <ChannelIcon id={c.id} />
                    </a>
                  </li>
                ))}
              <li>
                <a href={site.linkedin} aria-label="LinkedIn" rel="noopener">
                  <LinkedInIcon />
                </a>
              </li>
              <li>
                <a href={site.github} aria-label="GitHub" rel="noopener">
                  <GitHubIcon />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-0 border-t border-solid border-white/15 pt-6 text-[0.95rem] text-white/70">
          <span className="mr-auto">
            {fmt(t.footer.copyright, { year: site.year, name: t.hero.name })}
          </span>
          <a
            className={`${link} inline-flex items-center gap-2.5`}
            href={UNITED24}
            rel="noopener"
            aria-label={t.footer.ukraineLabel}
          >
            <svg viewBox="0 0 3 2" className="h-3.5 w-5 rounded-xs" aria-hidden="true">
              <rect width="3" height="1" fill="#0057b7" />
              <rect y="1" width="3" height="1" fill="#ffd700" />
            </svg>
            {t.footer.ukraine}
          </a>
          <a className={`${link} inline-flex items-center gap-1.5`} href="#top">
            {t.ui.backToTop} <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
