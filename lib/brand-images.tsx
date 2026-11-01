import { ImageResponse } from "next/og";

export function iconImage(size: number) {
  const corner = Math.round(size * 0.36);
  const fontSize = Math.round(size * 0.5);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#101B2D",
          color: "#F4F1EA",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          fontSize,
          fontWeight: 600,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 0,
            bottom: 0,
            width: corner,
            height: corner,
            background: "#9A3412",
          }}
        />
        <div style={{ display: "flex", marginRight: Math.round(size * 0.06) }}>C</div>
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
          background: "#101B2D",
          color: "#F4F1EA",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 28, height: 28, background: "#9A3412", marginRight: 18 }} />
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 4 }}>CORNERSTONECODE</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.05,
            letterSpacing: -1.5,
            maxWidth: 920,
          }}
        >
          Software the business can stand on.
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#D7D0C4",
            fontSize: 26,
          }}
        >
          <div style={{ display: "flex" }}>Build · Connect · Modernize · Lead</div>
          <div style={{ display: "flex" }}>Birmingham, Alabama</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
