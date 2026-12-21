import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { OkBotLoader } from "@/components/okbot/OkBotLoader";
import { BookingDialog } from "@/components/ui/BookingDialog";
import { ConsoleHello } from "@/components/ui/ConsoleHello";
import { IconSprite } from "@/components/ui/Icons";
import { site } from "@/content/site";
import { locales } from "@/i18n/config";
import { contentFor } from "@/i18n/content";
import { pageMetadata } from "@/i18n/metadata";
import "../tokens.css";
import "../globals.css";
import "../tailwind.css";
import "@/components/home/wall.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
  // Only small technical labels use it, so it must not compete with the headline font.
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { locale, t } = await contentFor(params);
  return {
    metadataBase: new URL(site.url),
    ...pageMetadata({
      locale,
      path: "/",
      title: t.meta.title,
      description: t.meta.description,
    }),
    title: { default: t.meta.title, template: t.meta.titleTemplate },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const content = await contentFor(params);
  return (
    <html lang={content.locale} className={`${manrope.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#top">
          {content.t.ui.skip}
        </a>
        <IconSprite />
        <Header content={content} />
        {children}
        <Footer content={content} />
        <ConsoleHello />
        <OkBotLoader zeroBugs={content.t.okbot.zeroBugs} />
        {/* Cookieless page-view analytics. Only on Vercel: elsewhere its script would 404. */}
        {process.env.VERCEL ? <Analytics /> : null}
        <BookingDialog url={site.booking} t={content.t.booking} />
      </body>
    </html>
  );
}
