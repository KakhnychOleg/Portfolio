import type { Dictionary } from "@/content/en/dictionary";
import type { CodeCardKind } from "@/content/types";

type CodeCardLabels = Pick<Dictionary["services"], "codeArch" | "codeCms" | "codeAi" | "codeQuery">;

/** Decorative code for areas without a screenshot. Syntax colours come from .code-card spans. */
export function CodeCard({ kind, t }: { kind: CodeCardKind; t: CodeCardLabels }) {
  if (kind === "arch")
    return (
      <div className="code-card">
        <span className="c">{t.codeArch}</span>
        <br />
        <span className="k">export function</span> Section({"{"} title, children {"}"}) {"{"}
        <br />
        &nbsp;&nbsp;<span className="k">return</span> &lt;section&gt;
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;&lt;h2&gt;{"{"}title{"}"}&lt;/h2&gt;{"{"}children{"}"}
        <br />
        &nbsp;&nbsp;&lt;/section&gt;;
        <br />
        {"}"}
      </div>
    );
  if (kind === "cms")
    return (
      <div className="code-card">
        <span className="c">{t.codeCms}</span>
        <br />
        <span className="k">export const</span> Pages = {"{"}
        <br />
        &nbsp;&nbsp;slug: <span className="s">&quot;pages&quot;</span>,
        <br />
        &nbsp;&nbsp;fields: [title, layout],
        <br />
        &nbsp;&nbsp;versions: <span className="k">true</span>,
        <br />
        {"};"}
      </div>
    );
  return (
    <div className="code-card">
      <span className="c">{t.codeAi}</span>
      <br />
      <span className="k">const</span> results = <span className="k">await</span> search({"{"}
      <br />
      &nbsp;&nbsp;query: <span className="s">&quot;{t.codeQuery}&quot;</span>,
      <br />
      &nbsp;&nbsp;embeddings: openai,
      <br />
      &nbsp;&nbsp;limit: <span className="s">10</span>,
      <br />
      {"});"}
    </div>
  );
}
