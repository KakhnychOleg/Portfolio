import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/content/site";
import type { Content } from "@/i18n/content";
import { ogSize } from "@/i18n/metadata";

export { ogSize };

const ink = "#0e0e0f";
const red = "#e2231a";
const muted = "#a6a6ad";
/** Photo column width: narrower keeps the PNG small enough for WhatsApp previews (~300 KB). */
const PHOTO_W = 520;

/** Files are read at build time; the image route is static, so this runs once per language. */
const asset = (...parts: string[]) => readFile(join(process.cwd(), "src", "app", ...parts));

async function fonts() {
  const [l6, l8, c6, c8] = await Promise.all([
    asset("fonts", "manrope-latin-600.ttf"),
    asset("fonts", "manrope-latin-800.ttf"),
    asset("fonts", "manrope-cyrillic-600.ttf"),
    asset("fonts", "manrope-cyrillic-800.ttf"),
  ]);
  // The Cyrillic subset is a separate family: Satori ignores a second file under the same name,
  // but it does fall back along the fontFamily list for letters the first family lacks.
  return [
    { name: "Manrope", data: l6, weight: 600 as const },
    { name: "Manrope", data: l8, weight: 800 as const },
    { name: "Manrope Cyrillic", data: c6, weight: 600 as const },
    { name: "Manrope Cyrillic", data: c8, weight: 800 as const },
  ];
}

/**
 * Social card for opengraph-image and twitter-image, in the page's language: dark panel with the
 * headline and three facts on the left, portrait on the right with a short soft seam.
 */
export async function renderOgImage({ t }: Content) {
  const og = t.og;
  const photo = `data:image/jpeg;base64,${(await asset("assets", "og-photo.jpg")).toString("base64")}`;
  const facts = [og.years, og.sites.replace("{n}", `${site.projectsDelivered}+`), og.speed];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: ink,
        color: "#ffffff",
        fontFamily: "Manrope, Manrope Cyrillic",
        position: "relative",
      }}
    >
      {/* Photo on the right, fading into the dark panel. */}
      <img
        src={photo}
        alt=""
        width={PHOTO_W}
        height={630}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: PHOTO_W,
          height: 630,
          objectFit: "cover",
          /* Bias left in the source so the face sits clear of the seam. */
          objectPosition: "28% 14%",
        }}
      />
      {/* ~48px soft seam — anything wider washed out the portrait. */}
      <div
        style={{
          position: "absolute",
          left: 1200 - PHOTO_W,
          top: 0,
          width: 48,
          height: 630,
          display: "flex",
          background: `linear-gradient(90deg, ${ink} 0%, rgba(14,14,15,0) 100%)`,
        }}
      />
      {/* Red accent line along the bottom edge. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: 1200,
          height: 10,
          display: "flex",
          background: red,
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 760,
          height: 630,
          padding: "64px 0 74px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: 40, fontWeight: 800 }}>
            OK<span style={{ color: red }}>.</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
            <span style={{ fontSize: 26, fontWeight: 800 }}>{og.name}</span>
            <span style={{ fontSize: 20, fontWeight: 600, color: muted }}>{og.role}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.04,
            letterSpacing: -2,
          }}
        >
          <span>{og.lines[0]}</span>
          <span style={{ color: red }}>{og.lines[1]}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ display: "flex", gap: 12 }}>
            {facts.map((fact) => (
              <div
                key={fact}
                style={{
                  display: "flex",
                  padding: "10px 18px",
                  borderRadius: 99,
                  border: "2px solid rgba(255,255,255,0.18)",
                  fontSize: 22,
                  fontWeight: 600,
                }}
              >
                {fact}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 22,
              fontWeight: 600,
              color: muted,
            }}
          >
            <div
              style={{ width: 12, height: 12, borderRadius: 99, background: red, display: "flex" }}
            />
            {og.open}
          </div>
        </div>
      </div>
    </div>,
    { ...ogSize, fonts: await fonts() },
  );
}

/**
 * The same card as a JPEG. Satori only outputs PNG, and a photo makes that PNG ~360 KB, above the
 * ~300 KB WhatsApp still previews; as a JPEG it is a fraction of that with no visible loss.
 */
export async function renderOgJpeg(content: Content) {
  const png = Buffer.from(await (await renderOgImage(content)).arrayBuffer());
  const jpeg = await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" },
  });
}
