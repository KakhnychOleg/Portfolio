import { channels } from "@/content/channels";
import { site } from "@/content/site";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { type Content, expertiseList } from "@/i18n/content";
import { paletteCommands } from "@/i18n/palette";
import { ContactMenu } from "./ContactMenu";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { type NavData, NavMenus } from "./NavMenus";

/** Builds the navigation once on the server; the interactive parts receive plain data. */
export function navData(content: Content): NavData {
  const { t, href } = content;
  return {
    expertise: expertiseList(content),
    links: [
      { href: href("/work"), label: t.nav.work },
      { href: href("/about"), label: t.nav.about },
      { href: href("/process"), label: t.nav.process },
      { href: href("/faq"), label: t.nav.faq },
    ],
    labels: {
      expertise: t.nav.expertise,
      contact: t.nav.contact,
      allExpertise: t.ui.allExpertise,
      expertiseLabel: t.mega.expertiseLabel,
      featuredLabel: t.mega.featuredLabel,
      featuredTitle: t.mega.featuredTitle,
      featuredText: t.mega.featuredText,
      featuredCta: t.mega.featuredCta,
      menu: t.ui.menu,
      closeMenu: t.ui.closeMenu,
      mainNav: t.ui.mainNav,
      mobileNav: t.ui.mobileNav,
      cta: t.ui.hireMe,
      cv: t.ui.downloadCv,
      home: t.ui.logoHome,
      language: t.ui.language,
      back: t.ui.back,
    },
    expertiseHref: href("/expertise"),
    contactHref: href("/contact"),
    homeHref: href("/"),
    cvHref: site.cv,
  };
}

export function Header({ content }: { content: Content }) {
  const { t, locale } = content;
  const data = navData(content);
  const localized = channels.map((c) => ({ ...c, name: t.channels[c.id] }));
  return (
    <header className="top">
      <div className="wrap">
        <Logo label={t.ui.logoHome} href={data.homeHref} />
        <NavMenus data={data} />
        <div className="top-cta">
          <CommandPalette
            commands={paletteCommands(content)}
            labels={t.palette}
            locale={locale}
            email={site.email}
          />
          <LangSwitch locale={locale} label={t.ui.language} />
          <ContactMenu
            channels={localized}
            label={t.ui.contactOptions}
            title={t.ui.contactChoose}
          />
          <MobileNav data={data} channels={localized} locale={locale} />
          <a className="btn btn-accent top-quote" href="#contact">
            {t.ui.hireMe}
          </a>
        </div>
      </div>
    </header>
  );
}
