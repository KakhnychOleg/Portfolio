import { Arrow } from "@/components/ui/Icons";
import type { Step } from "@/content/types";

interface Labels {
  label: string;
  title: string;
  cta: string;
}

/**
 * The six delivery stages, all visible. A two-column timeline on wide screens, one column on
 * narrow ones. No pinned scroll: the order is the numbers, and the page scrolls normally.
 */
export function Process({ steps, t }: { steps: Step[]; t: Labels }) {
  return (
    <section className="dark panel process sec" id="process" aria-labelledby="process-title">
      <div className="wrap">
        <div className="cases-head">
          <div>
            <p className="label">{t.label}</p>
            <h2 className="title" id="process-title">
              {t.title}
            </h2>
          </div>
          <a className="btn btn-accent" href="#contact">
            {t.cta} <Arrow />
          </a>
        </div>
        <ol className="stages">
          {steps.map((s, i) => (
            <li key={s.name} className="stage">
              <span className="stage-num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <ul>
                  {s.list.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
