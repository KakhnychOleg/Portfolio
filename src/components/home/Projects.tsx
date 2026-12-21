import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { works } from "@/content/works";
import type { Content } from "@/i18n/content";
import { cn } from "@/lib/cn";
import { findCase, slugify } from "@/lib/works";

type Key = keyof Content["t"]["home"]["projects"]["items"];

interface Tile {
  key: Key;
  /** Exact `name` in works.ts, or the name of a design concept. */
  name: string;
  src: string;
  /** Place in the 12-column mosaic; phones and tablets get two columns. */
  place: string;
  /** Background and position of a screenshot shown as an inset; otherwise it fills the tile. */
  inset?: { fill: string; image: string };
  /** Design concepts have no page here: they open the original project on Behance. */
  url?: string;
}

const behance =
  "https://www.behance.net/gallery/220832177/NFT-Collection-Nexus-Residences-by-SvitloEdu";

const large = "col-span-2 aspect-[3/2] lg:col-span-7 lg:row-span-2 lg:aspect-auto";
const side = "aspect-video lg:col-span-5 lg:aspect-auto";
const third = "aspect-video lg:col-span-4 lg:aspect-auto";

/** Desktop screens only: two large pictures on opposite sides, a row of three between them. */
const tiles: Tile[] = [
  {
    key: "unveiled",
    name: "Unveiled NFT",
    src: "wall/unveiled",
    place: large,
    inset: { fill: "glow-brand", image: "top-1/2 left-[5%] w-[90%] -translate-y-1/2 rounded-xl" },
    url: behance,
  },
  { key: "mining", name: "EZ Blockchain", src: "wall/ezblockchain", place: side },
  { key: "store", name: "Allis Trade", src: "tiles/shop", place: side },
  {
    key: "freight",
    name: "NVA Transportation",
    src: "shots/nvatransportation-desktop-hd",
    place: third,
  },
  {
    key: "ledger",
    name: "LedgerPeek",
    src: "shots/ledgerpeek-desktop",
    place: `${third} max-lg:col-span-2`,
    inset: { fill: "glow-ember", image: "top-[14%] left-[9%] w-[82%] rounded-t-xl" },
  },
  { key: "nexus", name: "Nexus Residences", src: "wall/nexus", place: third, url: behance },
  {
    key: "gymnasium",
    name: "Vyturio Progimnazija",
    src: "tiles/school",
    place: side,
    inset: { fill: "glow-navy", image: "top-[14%] left-[9%] w-[82%] rounded-t-xl" },
  },
  {
    key: "saas",
    name: "SoloDesk",
    src: "tiles/solodesk",
    place: `${large} lg:col-start-6`,
    inset: { fill: "glow-ink-strong", image: "-bottom-2 left-[6%] w-[88%] rounded-t-xl" },
  },
  {
    key: "dental",
    name: "Picklinika",
    src: "tiles/implants",
    place: side,
    inset: { fill: "glow-paper", image: "top-[14%] left-[9%] w-[82%] rounded-t-xl" },
  },
];

/** Live projects that are named but not pictured in this section. */
const also = [
  "Sauna Zeder",
  "Venus Med Clinic",
  "Overwatch-Clan",
  "Buro Creative Lab",
  "Clever Transco",
  "Philly News",
  "Mirkas",
];

/** Work as a mosaic of posters. Every tile opens the project's page. */
export function Projects({ content }: { content: Content }) {
  const { t, href } = content;
  const copy = t.home.projects;
  return (
    <section id="work" className="dark mx-3 rounded-[2.25rem]" aria-labelledby="work-title">
      <div className="px-3 py-14 md:px-8 md:py-20 lg:px-10">
        <div className="mb-9 grid gap-4 px-3 md:mb-12 md:grid-cols-[1fr_auto] md:items-end md:px-0">
          <h2 id="work-title" className="t-h2">
            {copy.title}
          </h2>
          <p className="t-lead max-w-[18em] text-white/70">{copy.lead}</p>
        </div>
        <ul className="grid list-none grid-flow-dense grid-cols-2 gap-3 p-0 md:gap-4 lg:auto-rows-[clamp(12.5rem,17.5vw,18rem)] lg:grid-cols-12">
          {tiles.map((tile) => (
            <li key={tile.key} className={cn("min-w-0", tile.place)}>
              <Poster tile={tile} about={copy.items[tile.key]} href={href} />
            </li>
          ))}
        </ul>
        <div className="mt-12 grid items-center gap-8 px-3 md:px-0 lg:mt-16 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="text-lg font-semibold text-white/70">{copy.also}</h3>
            <ul className="mt-4 flex list-none flex-wrap gap-x-9 gap-y-3 p-0 text-xl font-extrabold tracking-[-0.03em] md:text-2xl">
              {also.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
          <a
            className={cn(buttonVariants({ variant: "light", size: "lg" }), "justify-self-start")}
            href={href("/work")}
          >
            {copy.all}
          </a>
        </div>
      </div>
    </section>
  );
}

function Poster({ tile, about, href }: { tile: Tile; about: string; href: Content["href"] }) {
  if (!tile.url && !findCase(works, slugify(tile.name))) return null;
  const big = tile.place.startsWith(large);
  const link = tile.url
    ? { href: tile.url, target: "_blank", rel: "noopener" }
    : { href: href(`/work/${slugify(tile.name)}`) };
  return (
    <a
      {...link}
      className={cn(
        "group relative block h-full overflow-hidden rounded-[1rem] text-ink md:rounded-[1.75rem]",
        tile.inset?.fill ?? "bg-[var(--panel-2)]",
      )}
    >
      <Image
        src={`/images/${tile.src}.webp`}
        alt=""
        width={1600}
        height={tile.src.startsWith("wall/") ? 900 : 1000}
        // Close to the first screen: must not compete with its headline.
        fetchPriority="low"
        sizes={big ? "(max-width: 1023px) 94vw, 56vw" : "(max-width: 1023px) 47vw, 40vw"}
        className={cn(
          "absolute transition-transform duration-700 ease-soft",
          tile.inset
            ? cn(
                "h-auto shadow-[0_1.5rem_3.5rem_-1rem_rgb(14_14_15/0.6)] group-hover:scale-[1.02]",
                tile.inset.image,
              )
            : "inset-0 size-full object-cover object-top group-hover:scale-[1.03]",
        )}
      />
      {/* The pictures speak for themselves; the name comes with the pointer or the focus. */}
      <span
        aria-hidden="true"
        className="absolute bottom-4 left-4 flex translate-y-2 items-center gap-1.5 rounded-full bg-white px-4 py-2 font-semibold opacity-0 transition duration-300 ease-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        {tile.name} <ArrowUpRight className="size-4" />
      </span>
      <span className="sr-only">
        {tile.name}. {about}
      </span>
    </a>
  );
}
