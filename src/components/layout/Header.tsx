import { channels } from "@/content/channels";
import { site } from "@/content/site";
import { type Content, industryList, serviceTree } from "@/i18n/content";
import { ContactMenu } from "./ContactMenu";
import { LangSwitch } from "./LangSwitch";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { type NavData, NavMenus } from "./NavMenus";

/** Builds the navigation once on the server; the interactive parts receive plain data. */
export function navData(content: Content): NavData {
  const { t, href } = content;
  return {
    services: serviceTree(content),
    industries: industryList(content),
    links: [
      { href: href("/work"), label: t.nav.work },
      { href: href("/process"), label: t.nav.process },
      { href: href("/about"), label: t.nav.about },
      { href: href("/blog"), label: t.nav.blog },
    ],
    labels: {
      services: t.nav.services,
      industries: t.nav.industries,
      contact: t.nav.contact,
      faq: t.nav.faq,
      allServices: t.ui.allServices,
      servicesLabel: t.mega.servicesLabel,
      industriesLabel: t.mega.industriesLabel,
      industriesText: t.mega.industriesText,
      featuredLabel: t.mega.featuredLabel,
      featuredTitle: t.mega.featuredTitle,
      featuredText: t.mega.featuredText,
      featuredCta: t.mega.featuredCta,
      menu: t.ui.menu,
      closeMenu: t.ui.closeMenu,
      mainNav: t.ui.mainNav,
      mobileNav: t.ui.mobileNav,
      cta: t.ui.freeEstimate,
      home: t.ui.logoHome,
      language: t.ui.language,
      bookCall: t.ui.bookCall,
      back: t.ui.back,
      allIndustries: t.ui.allIndustries,
    },
    servicesHref: href("/services"),
    industriesHref: href("/industries"),
    contactHref: href("/contact"),
    faqHref: href("/faq"),
    homeHref: href("/"),
    bookingUrl: site.booking,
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
          <LangSwitch locale={locale} label={t.ui.language} />
          <ContactMenu
            channels={localized}
            label={t.ui.contactOptions}
            title={t.ui.contactChoose}
          />
          <MobileNav data={data} channels={localized} locale={locale} />
          <a className="btn btn-accent top-quote" href="#contact">
            {t.ui.getQuote}
          </a>
        </div>
      </div>
    </header>
  );
}
