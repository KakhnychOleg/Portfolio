import { Arrow, ChannelIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { channels } from "@/content/channels";
import { site } from "@/content/site";
import { works } from "@/content/works";
import { type Content, expertiseList } from "@/i18n/content";
import { fmt } from "@/lib/format";
import { pickCases, workSlug } from "@/lib/works";
import { Logo } from "./Logo";

const UNITED24 = "https://u24.gov.ua/";

export function Footer({ content }: { content: Content }) {
  const { t, href } = content;
  const pages = [
    { href: href("/about"), label: t.nav.about },
    { href: href("/work"), label: t.nav.work },
    { href: href("/expertise"), label: t.ui.allExpertise },
    { href: href("/process"), label: t.nav.process },
    { href: href("/faq"), label: t.nav.faq },
    { href: href("/contact"), label: t.nav.contact },
  ];
  const featured = pickCases(works);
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
            <a href={site.github} aria-label="GitHub" rel="noopener">
              <GitHubIcon />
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
        <nav aria-label={t.footer.expertise}>
          <h3>{t.footer.expertise}</h3>
          <ul>
            {expertiseList(content).map((x) => (
              <li key={x.slug}>
                <a href={x.href}>{x.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.work}>
          <h3>{t.footer.work}</h3>
          <ul>
            {featured.map((w) => (
              <li key={w.name}>
                <a href={href(`/work/${workSlug(w)}`)}>{w.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.pages}>
          <h3>{t.footer.pages}</h3>
          <ul>
            {pages.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href={site.cv} download>
                {t.ui.downloadCv}
              </a>
            </li>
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
            <li>
              <a href={site.linkedin} rel="noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} rel="noopener">
                GitHub
              </a>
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
        <span>{fmt(t.footer.copyright, { year: site.year, name: site.person.name })}</span>
        <nav aria-label={t.ui.backToTop}>
          <a href="#top">{t.ui.backToTop}</a>
        </nav>
      </div>
    </footer>
  );
}
