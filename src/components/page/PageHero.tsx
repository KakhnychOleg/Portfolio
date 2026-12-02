import type { ReactNode } from "react";
import { Arrow } from "@/components/ui/Icons";
import { JsonLd } from "@/components/ui/JsonLd";
import { absolute } from "@/i18n/schema";
import { breadcrumbList } from "@/lib/json-ld";

export interface Crumb {
  name: string;
  href: string;
}

interface Props {
  crumbs: Crumb[];
  label: string;
  title: string;
  lead: string;
  label2?: string;
  cta?: { primary: string; secondary?: { label: string; href: string } };
  /** Pills under the lead, e.g. the stack of a service. */
  pills?: string[];
  /** Right column: a screenshot or any visual. */
  aside?: ReactNode;
}

/** First screen of every inner page: breadcrumbs (with BreadcrumbList schema), H1, lead, CTAs. */
export function PageHero({ crumbs, label, title, lead, cta, pills, aside, label2 }: Props) {
  return (
    <section className={`wrap page-hero${aside ? " has-aside" : ""}`} aria-labelledby="page-title">
      <div>
        <Crumbs crumbs={crumbs} label={label2} />
        <p className="label">{label}</p>
        <h1 className="page-title" id="page-title">
          {title}
        </h1>
        <p className="lead">{lead}</p>
        {pills && (
          <div className="tags">
            {pills.map((p) => (
              <span key={p} className="pill">
                {p}
              </span>
            ))}
          </div>
        )}
        {cta && (
          <div className="hero-cta">
            <a className="btn btn-accent" href="#contact">
              {cta.primary} <Arrow />
            </a>
            {cta.secondary && (
              <a className="btn btn-ghost" href={cta.secondary.href}>
                {cta.secondary.label} <Arrow />
              </a>
            )}
          </div>
        )}
      </div>
      {aside && <div className="page-hero-aside">{aside}</div>}
    </section>
  );
}

/** Breadcrumb trail with its BreadcrumbList schema. The last crumb is the current page. */
export function Crumbs({ crumbs, label }: { crumbs: Crumb[]; label?: string }) {
  return (
    <nav className="crumbs" aria-label={label ?? "Breadcrumbs"}>
      <JsonLd
        data={[breadcrumbList(crumbs.map((c) => ({ name: c.name, url: absolute(c.href) })))]}
      />
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.href}>
            {i < crumbs.length - 1 ? (
              <a href={c.href}>{c.name}</a>
            ) : (
              <span aria-current="page">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
