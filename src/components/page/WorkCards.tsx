import Image from "next/image";
import { Arrow } from "@/components/ui/Icons";
import type { Category, Work } from "@/content/types";
import { host } from "@/lib/works";

/** Grid of real projects: screenshot, name, summary, and links to the case page and the live site. */
export function WorkCards({
  works,
  categories,
  visit,
  pageHref,
}: {
  works: Work[];
  categories: Record<Category, string>;
  visit: string;
  /** Case page of a project, when it has one. */
  pageHref?: (work: Work) => string | undefined;
}) {
  return (
    <ul className="work-cards">
      {works.map((w) => {
        const page = pageHref?.(w);
        return (
          <li key={w.name} className="work-card">
            {w.shot ? (
              <Image
                src={`/images/shots/${w.shot}-desktop.webp`}
                alt=""
                width={1440}
                height={900}
                sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 28rem"
              />
            ) : (
              <div className="work-ph" aria-hidden="true">
                {w.name}
              </div>
            )}
            <div className="work-body">
              <span className="pill">{categories[w.category]}</span>
              <h3>{page ? <a href={page}>{w.name}</a> : w.name}</h3>
              <p>{w.summary}</p>
              {!w.offline && (
                <a href={w.url} rel="noopener" className="work-link">
                  {visit} {host(w.url)} <Arrow />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
