import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${site.name}: web and app development agency`;

/** Social card shared by opengraph-image and twitter-image. */
export function renderOgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#ffffff",
        color: "#0e0e0f",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "baseline", gap: 12, fontSize: 44, fontWeight: 800 }}
      >
        OK<span style={{ color: "#e2231a" }}>.</span>
        <span style={{ fontSize: 30, fontWeight: 600, color: "#5f5f66" }}>Studio</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 84,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: -3,
        }}
      >
        <span>We build, fix and grow</span>
        <span style={{ color: "#e2231a" }}>websites & web apps</span>
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#5f5f66" }}>
        Founder-led web development agency · React · Next.js · WordPress
      </div>
    </div>,
    ogSize,
  );
}
