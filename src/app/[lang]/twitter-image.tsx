import { en } from "@/content/en/dictionary";
import { locales } from "@/i18n/config";
import { contentFor } from "@/i18n/content";
import { ogSize, renderOgJpeg } from "../og";

export const alt = en.og.alt;
export const size = ogSize;
export const contentType = "image/jpeg";

/** Rendered at build time, once per language. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** The social card in the page's language (/ → English, /ua → Ukrainian). */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  return renderOgJpeg(await contentFor(params));
}
