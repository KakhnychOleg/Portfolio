import "./process-dial.css";

const R = 118;
const C = 160;

/**
 * Decorative hero visual for the process page: an arm steps around six stage nodes, each lighting
 * up as it arrives, while the stage name in the middle crossfades. Pure CSS (transform and
 * opacity), no JavaScript; static on the first stage under reduced motion.
 */
export function ProcessDial({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="pdial" aria-hidden="true">
      <svg viewBox="0 0 320 320">
        <g className="pdial-ring">
          <circle cx={C} cy={C} r={150} />
        </g>
        <circle className="pdial-track" cx={C} cy={C} r={R} />
        <g className="pdial-arm">
          <line x1={C} y1={C - 74} x2={C} y2={C - R + 18} />
          <circle className="pdial-glow" cx={C} cy={C - R} r={26} />
        </g>
        {steps.map((_, i) => {
          const a = (i * Math.PI) / 3;
          const x = C + R * Math.sin(a);
          const y = C - R * Math.cos(a);
          return (
            <g
              key={i}
              className={`pdial-node${i === 0 ? " first" : ""}`}
              style={{ "--i": i } as React.CSSProperties}
            >
              <circle className="pdial-base" cx={x} cy={y} r={17} />
              <text x={x} y={y} dominantBaseline="central" textAnchor="middle">
                {String(i + 1).padStart(2, "0")}
              </text>
              {/* The lit state is a separate layer, so only its opacity and scale animate. */}
              <g className="pdial-on">
                <circle cx={x} cy={y} r={17} />
                <text x={x} y={y} dominantBaseline="central" textAnchor="middle">
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            </g>
          );
        })}
        <circle className="pdial-core" cx={C} cy={C} r={76} />
      </svg>
      <div className="pdial-labels">
        {steps.map((s, i) => (
          <p key={s} style={{ "--i": i } as React.CSSProperties}>
            <span>
              {label} {String(i + 1).padStart(2, "0")}
            </span>
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}
