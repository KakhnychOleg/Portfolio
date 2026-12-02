import Image from "next/image";
import { Arrow } from "@/components/ui/Icons";
import type { Category, Work } from "@/content/types";
import { host } from "@/lib/works";

/** Grid of real projects: screenshot when we have one, then name, summary and a link. */
export function WorkCards({
  works,
  categories,
  visit,
}: {
  works: Work[];
  categories: Record<Category, string>;
  visit: string;
}) {
  return (
    <ul className="work-cards">
      {works.map((w) => (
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
            <h3>{w.name}</h3>
            <p>{w.summary}</p>
            {!w.offline && (
              <a href={w.url} rel="noopener" className="work-link">
                {visit} {host(w.url)} <Arrow />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
