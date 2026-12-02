import { Arrow, ChannelIcon, LinkedInIcon } from "@/components/ui/Icons";
import { channels } from "@/content/channels";
import { site } from "@/content/site";
import { type Content, industryList, serviceTree } from "@/i18n/content";
import { fmt } from "@/lib/format";
import { Logo } from "./Logo";

const UNITED24 = "https://u24.gov.ua/";

export function Footer({ content }: { content: Content }) {
  const { t, href } = content;
  const groups = serviceTree(content);
  const company = [
    { href: href("/about"), label: t.nav.about },
    { href: href("/work"), label: t.nav.work },
    { href: href("/process"), label: t.nav.process },
    { href: href("/services"), label: t.ui.allServices },
    { href: href("/blog"), label: t.nav.blog },
    { href: href("/faq"), label: t.nav.faq },
    { href: href("/contact"), label: t.nav.contact },
  ];
  return (
    <footer className="site-footer">
      <div className="foot-top">
        <div className="foot-brand">
          <Logo label={t.ui.logoHome} href={href("/")} />
          <p>{t.footer.about}</p>
          <div className="foot-icons">
            {channels.map((c) => (
              <a key={c.id} href={c.href} aria-label={t.channels[c.id]}>
                <ChannelIcon id={c.id} />
              </a>
            ))}
            <a href={site.linkedin} aria-label="LinkedIn" rel="noopener">
              <LinkedInIcon />
            </a>
          </div>
          <a className="uaflag" href={UNITED24} rel="noopener" aria-label={t.footer.ukraineLabel}>
            <svg viewBox="0 0 3 2" aria-hidden="true">
              <rect width="3" height="1" fill="#0057b7" />
              <rect y="1" width="3" height="1" fill="#ffd700" />
            </svg>
            {t.footer.ukraine}
          </a>
        </div>
        {groups.slice(0, 3).map((g) => (
          <nav key={g.group} aria-label={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <a href={s.href}>{s.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label={t.footer.industries}>
          <h3>{t.footer.industries}</h3>
          <ul>
            {industryList(content).map((i) => (
              <li key={i.slug}>
                <a href={i.href}>{i.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        {groups.slice(3).map((g) => (
          <nav key={g.group} aria-label={g.name}>
            <h3>{g.name}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s.slug}>
                  <a href={s.href}>{s.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <nav aria-label={t.footer.company}>
          <h3>{t.footer.company}</h3>
          <ul>
            {company.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3>{t.footer.contact}</h3>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={`https://t.me/${site.telegram}`}>Telegram @{site.telegram}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="foot-cta">
        <b>{t.footer.ctaTitle}</b>
        <a className="btn btn-accent" href="#contact">
          {t.footer.ctaButton} <Arrow />
        </a>
      </div>
      <div className="foot-bottom">
        <span>
          {fmt(t.footer.copyright, {
            year: site.year,
            name: site.name,
            founder: site.founder.name,
          })}
        </span>
        <nav aria-label={t.ui.backToTop}>
          <a href="#top">{t.ui.backToTop}</a>
        </nav>
      </div>
    </footer>
  );
}
