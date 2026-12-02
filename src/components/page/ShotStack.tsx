import Image from "next/image";
import "./shot-stack.css";

/**
 * About hero visual: real project screenshots in browser frames, stacked in depth. Every 3s the
 * front card slides away and rejoins at the back. Transform and opacity only, no JavaScript.
 */
export function ShotStack({
  shots,
  badge,
}: {
  shots: { shot: string; name: string }[];
  badge: { value: string; label: string; note: string };
}) {
  return (
    <div
      className="sstack"
      aria-hidden="true"
      style={{ "--n": shots.length } as React.CSSProperties}
    >
      <div className="sstack-scene">
        {shots.map((s, k) => (
          <div key={s.shot} className="sstack-card" style={{ "--k": k } as React.CSSProperties}>
            <div className="browser-bar">
              <b />
              <b />
              <b />
              <span>{s.name}</span>
            </div>
            <Image
              src={`/images/shots/${s.shot}-desktop.webp`}
              alt=""
              width={1440}
              height={900}
              sizes="(max-width: 1000px) 80vw, 32rem"
              loading={k === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>
      <div className="sstack-badge">
        <b>{badge.value}</b>
        <span>{badge.label}</span>
        <small>{badge.note}</small>
      </div>
    </div>
  );
}
