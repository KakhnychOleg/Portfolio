"use client";

import { useState, type CSSProperties } from "react";
import { Arrow } from "@/components/ui/Icons";
import { Device } from "@/components/ui/Device";
import type { Category, Work } from "@/content/types";
import { PAGE_FIRST, PAGE_STEP, moreLabel, paginate } from "@/lib/paginate";
import { categoriesOf, filterByCategory, host } from "@/lib/works";

export interface CasesLabels {
  label: string;
  title: string;
  lead: string;
  filterLabel: string;
  all: string;
  visitSite: string;
  projectDetails: string;
  allProjects: string;
  more: string;
  categories: Record<Category, string>;
}

interface Props {
  cases: Work[];
  /** Every live project, for the "All projects" list. */
  archive: Work[];
  /** Case page path by project name. */
  pages: Record<string, string>;
  t: CasesLabels;
  /** Open the "All projects" list from the start (the Work page). */
  archiveOpenInitially?: boolean;
  /** The section is the page's main heading level 1. */
  asPage?: boolean;
}

/** Sticky stacking case cards with category filters, then a paginated list of all live projects. */
export function Cases({ cases, archive, pages, t, archiveOpenInitially = false, asPage }: Props) {
  const categoryLabel = t.categories;
  const H = asPage ? "h1" : "h2";
  const [filter, setFilter] = useState<Category | "all">("all");
  const [archiveOpen, setArchiveOpen] = useState(archiveOpenInitially);
  const [shown, setShown] = useState(PAGE_FIRST);
  const filters: (Category | "all")[] = ["all", ...categoriesOf(cases)];
  const page = paginate(archive, shown);

  return (
    <section className="dark panel sec" id="cases" aria-labelledby="cases-title" data-okbot-spot>
      <div className="wrap">
        <div className="cases-head">
          <div>
            <p className="label">{t.label}</p>
            <H className="title" id="cases-title">
              {t.title}
            </H>
            <p className="lead">{t.lead}</p>
          </div>
          <div className="filters" role="group" aria-label={t.filterLabel}>
            {filters.map((key) => (
              <button
                key={key}
                type="button"
                className={`pill${filter === key ? " on" : ""}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {key === "all" ? t.all : categoryLabel[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="cases">
          {filterByCategory(cases, filter).map((w) => (
            <article
              key={w.name}
              className="case"
              style={{ "--glow": w.glow ?? "#e2231a" } as CSSProperties}
            >
              <div className="case-info">
                <div className="tags">
                  <span className="pill">{categoryLabel[w.category]}</span>
                  <span className="pill">{host(w.url)}</span>
                </div>
                <h3>{w.name}</h3>
                <p>{w.summary}</p>
                <div className="tags">
                  {w.tags.map((tag) => (
                    <span key={tag} className="pill">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="case-actions">
                  <a className="btn btn-accent" href={pages[w.name]}>
                    {t.projectDetails} <span className="sr-only">{w.name}</span>
                    <Arrow />
                  </a>
                  <a className="btn btn-ghost" href={w.url} rel="noopener">
                    {t.visitSite} <span className="sr-only">{w.name}</span>
                    <Arrow />
                  </a>
                </div>
              </div>
              <div className="case-media" aria-hidden="true">
                {w.shot && <Device shot={w.shot} />}
              </div>
            </article>
          ))}
        </div>

        <div className="cases-more">
          <button
            type="button"
            className="btn btn-ghost"
            aria-expanded={archiveOpen}
            aria-controls="archive"
            onClick={() => setArchiveOpen((o) => !o)}
          >
            {t.allProjects} <Arrow />
          </button>
        </div>
        <ul className="archive" id="archive" hidden={!archiveOpen}>
          {page.items.map((w) => (
            <li key={w.name}>
              <a href={pages[w.name] ?? w.url}>
                <b>{w.name}</b>
                <span>{categoryLabel[w.category]}</span>
                <span>{w.summary}</span>
                <span className="dom">{host(w.url)}</span>
              </a>
            </li>
          ))}
        </ul>
        {archiveOpen && page.rest > 0 && (
          <div className="cases-more">
            <button
              type="button"
              className="btn btn-ghost more"
              onClick={() => setShown((n) => n + PAGE_STEP)}
            >
              {moreLabel(page, t.more)}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
