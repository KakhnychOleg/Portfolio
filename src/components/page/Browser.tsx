import Image from "next/image";

/** A screenshot in a browser frame. */
export function Browser({
  shot,
  caption,
  priority,
}: {
  shot: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">
        <b />
        <b />
        <b />
        <span>{caption}</span>
      </div>
      <Image
        src={`/images/shots/${shot}-desktop.webp`}
        alt=""
        width={1440}
        height={900}
        sizes="(max-width: 1000px) 90vw, 40rem"
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : undefined}
      />
    </div>
  );
}
