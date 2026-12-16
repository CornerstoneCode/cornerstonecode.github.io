import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";
import { BRAND_NAME, HERO_HEADLINE, LOCATION } from "@/lib/site";

const ink = "#110F0D";
const text = "#F7F5F0";
const muted = "#C9C2B8";
const accent = "#E09648";

export function iconImage(size: number) {
  const stroke = Math.max(2, Math.round(size * 0.07));
  const block = Math.round(size * 0.28);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: ink,
          display: "flex",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: Math.round(size * 0.18),
            top: Math.round(size * 0.18),
            width: Math.round(size * 0.46),
            height: stroke,
            background: text,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: Math.round(size * 0.18),
            top: Math.round(size * 0.18),
            width: stroke,
            height: Math.round(size * 0.64),
            background: text,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: Math.round(size * 0.18),
            bottom: Math.round(size * 0.18),
            width: Math.round(size * 0.28),
            height: stroke,
            background: text,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: Math.round(size * 0.16),
            bottom: Math.round(size * 0.16),
            width: block,
            height: block,
            background: accent,
          }}
        />
      </div>
    ),
    { width: size, height: size },
  );
}

export function socialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: ink,
          color: text,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 22, height: 22, background: accent, marginRight: 16 }} />
          <div style={{ display: "flex", fontSize: 24, letterSpacing: siteConfig.consultingEnabled ? 4 : 1, color: muted }}>
            {siteConfig.consultingEnabled ? "CORNERSTONECODE" : BRAND_NAME}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 48, lineHeight: 1.08, letterSpacing: -1, maxWidth: 980 }}>
          {HERO_HEADLINE}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: muted, fontSize: 24 }}>
          <div style={{ display: "flex" }}>
            {siteConfig.consultingEnabled ? "Connect · AI · Modernize · Build · Open source" : "Open source · Speaking · Birmingham"}
          </div>
          <div style={{ display: "flex" }}>{LOCATION}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
