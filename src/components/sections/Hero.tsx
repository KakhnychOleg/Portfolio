import { getImageProps } from "next/image";
import { WallScene } from "@/components/home/WallScene";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/i18n/content";

/** On the wall: Oleh's design concepts, marked as such, then sites he built. */
const shown = [
  { key: "nexus", name: "Nexus Residences", file: "nexus" },
  { key: "unveiled", name: "Unveiled NFT", file: "unveiled" },
  { key: "saas", name: "SoloDesk", file: "solodesk" },
  { key: "ez", name: "EZ Blockchain", file: "ezblockchain" },
] as const;

const image = (file: string, width: number) =>
  getImageProps({
    src: `/images/wall/${file}.webp`,
    alt: "",
    width,
    height: Math.round((width * 9) / 16),
  }).props.src;

/** The promise next to the proof: real sites on a wall of tiles. */
export function Hero({ content }: { content: Content }) {
  const { t } = content;
  const projects = shown.map(({ key, name, file }) => ({
    name,
    about: t.hero.wall.items[key],
    // The sources for 2x screens: 1080 px wide on phones, 1920 px on the rest.
    phone: image(file, 540),
    desktop: image(file, 960),
  }));
  return (
    <WallScene t={t.hero} projects={projects}>
      <h1 id="hero-title" className="wall-title">
        {t.hero.title}
      </h1>
      <p className="wall-text text-muted">{t.hero.lead}</p>
      <div className="wall-actions">
        <a className={buttonVariants({ size: "lg" })} href="#contact">
          {t.ui.discussProject}
        </a>
        <a
          className={`${buttonVariants({ variant: "text", size: "text" })} max-sm:w-full`}
          href="#work"
        >
          {t.hero.work}
        </a>
      </div>
    </WallScene>
  );
}
