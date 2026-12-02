"use client";

import Image from "next/image";
import { useState } from "react";
import type { Dictionary } from "@/content/en/dictionary";

/** Accordion of services; one item is open at a time and the visual on the left follows it. */
export function Services({ t }: { t: Dictionary["services"] }) {
  const services = t.items;
  const [active, setActive] = useState(0);
  return (
    <section className="sec wrap" id="services" aria-labelledby="services-title">
      <p className="label">{t.label}</p>
      <h2 className="title" id="services-title">
        {t.title}
      </h2>
      <p className="lead">{t.lead}</p>
      <div className="expertise">
        <div className="exp-visual" aria-hidden="true">
          {services.map((s, i) => (
            <figure key={s.name} className={i === active ? "on" : undefined}>
              {s.shot ? (
                <div className="browser">
                  <div className="browser-bar">
                    <b />
                    <b />
                    <b />
                    <span>{s.cap}</span>
                  </div>
                  <Image
                    src={`/images/shots/${s.shot}-desktop.webp`}
                    alt=""
                    width={1440}
                    height={900}
                    sizes="(max-width: 1000px) 90vw, 36rem"
                  />
                </div>
              ) : (
                <CodeCard comment={t.codeComment} query={t.codeQuery} />
              )}
              <figcaption>{s.cap}</figcaption>
            </figure>
          ))}
        </div>
        <ol className="exp-list">
          {services.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.name} className={`exp-item${on ? " on" : ""}`}>
                <h3>
                  <button
                    type="button"
                    className="exp-head"
                    id={`exp-h-${i}`}
                    aria-expanded={on}
                    aria-controls={`exp-${i}`}
                    onClick={() => setActive(i)}
                  >
                    <span className="exp-num">{String(i + 1).padStart(2, "0")}/</span>
                    <span className="exp-name">{s.name}</span>
                    <span className="exp-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="exp-body"
                  id={`exp-${i}`}
                  role="region"
                  aria-labelledby={`exp-h-${i}`}
                >
                  <div>
                    <p>{s.text}</p>
                    <ul>
                      {s.list.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {s.tags.map((t) => (
                        <span key={t} className="pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function CodeCard({ comment, query }: { comment: string; query: string }) {
  return (
    <div className="code-card">
      <span className="c">{comment}</span>
      <br />
      <span className="k">const</span> results = <span className="k">await</span> search({"{"}
      <br />
      &nbsp;&nbsp;query: <span className="s">&quot;{query}&quot;</span>,
      <br />
      &nbsp;&nbsp;embeddings: openai,
      <br />
      &nbsp;&nbsp;limit: <span className="s">10</span>,
      <br />
      {"});"}
    </div>
  );
}
