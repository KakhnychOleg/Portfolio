import Image from "next/image";
import { BASE, deckPoints, keyPolygons, trackpadPoints } from "@/lib/laptop-base";

const KEYS = keyPolygons();

/** Laptop + phone showing the first screen of a site. Decorative: the case text carries the content. */
export function Device({ shot, priority }: { shot: string; priority?: boolean }) {
  return (
    <div className="device">
      <div className="laptop">
        <div className="lid">
          <div className="screen">
            <Image
              src={`/images/shots/${shot}-desktop.webp`}
              alt=""
              width={1440}
              height={900}
              sizes="(max-width: 1000px) 80vw, 38rem"
              fetchPriority={priority ? "high" : undefined}
              loading={priority ? "eager" : undefined}
            />
          </div>
        </div>
        <LaptopBase />
      </div>
      <div className="phone">
        <div className="phone-screen">
          <Image
            src={`/images/shots/${shot}-mobile.webp`}
            alt=""
            width={780}
            height={1688}
            sizes="(max-width: 1000px) 18vw, 9rem"
          />
        </div>
      </div>
    </div>
  );
}

export function LaptopBase() {
  const { width: W, height: H, back, depth } = BASE;
  return (
    <svg className="base" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <defs>
        <linearGradient id="dk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3b40" />
          <stop offset="1" stopColor="#28282c" />
        </linearGradient>
        <linearGradient id="lp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a5a61" />
          <stop offset=".25" stopColor="#2a2a2e" />
          <stop offset="1" stopColor="#121214" />
        </linearGradient>
      </defs>
      <polygon points={deckPoints} fill="url(#dk)" />
      <g fill="#0d0d0f" stroke="#050506" strokeWidth=".6">
        {KEYS.map((points, i) => (
          <polygon key={i} points={points} />
        ))}
      </g>
      <polygon points={trackpadPoints} fill="#323237" stroke="#1d1d21" strokeWidth=".8" />
      <path
        d={`M0 ${depth} H${W} V${depth + 14} Q${W} ${H} ${W - 14} ${H} H14 Q0 ${H} 0 ${depth + 14} Z`}
        fill="url(#lp)"
      />
      <path
        d={`M440 ${depth} H560 Q558 ${depth + 7} 548 ${depth + 7} H452 Q442 ${depth + 7} 440 ${depth} Z`}
        fill="#141416"
      />
      <line x1={back} y1=".5" x2={W - back} y2=".5" stroke="#6a6a72" />
    </svg>
  );
}
