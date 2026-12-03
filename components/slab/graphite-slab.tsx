import type { CSSProperties, ReactNode } from "react";

function Face({ children }: { children: ReactNode }) {
  return (
    <div className="graphite-face">
      {children}
      <div className="graphite-sheen" />
      <div className="graphite-lit" />
    </div>
  );
}

export function GraphiteSlab({ children, reflect = true }: { children: ReactNode; reflect?: boolean }) {
  return (
    <div className="graphite-stage pb-[20%]">
      <div className="graphite-slab">
        <div className="graphite-edge-top" />
        <div className="graphite-edge-left" />
        <div className="graphite-edge-bottom" />
        <Face>{children}</Face>
        {reflect ? (
          <div className="graphite-reflect">
            <div className="graphite-reflect-inner">
              <Face>{children}</Face>
            </div>
          </div>
        ) : null}
        <div className="graphite-shadow" />
      </div>
    </div>
  );
}

export function DesignFrame({ width, height, children }: { width: number; height: number; children: ReactNode }) {
  const style = { "--design-w": String(width), "--design-h": String(height) } as CSSProperties;
  return (
    <div className="design-frame" style={style}>
      <div className="design-canvas">{children}</div>
    </div>
  );
}

export function AmberSeam({ at }: { at: number }) {
  if (at <= 0 || at >= 100) {
    return null;
  }
  return (
    <div className="pointer-events-none absolute inset-y-0 z-20" style={{ left: `${at}%`, width: 2 }}>
      <div
        className="absolute inset-y-0 -left-2 w-5"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(246,215,168,0.9), rgba(217,137,59,0.18) 46%, transparent 72%)",
          filter: "blur(1px)",
        }}
      />
      <div
        className="absolute inset-y-0 left-0 w-[2px]"
        style={{
          background: "linear-gradient(#f6d7a8, #d9893b 40%, #d9893b 85%, #f6d7a8)",
          boxShadow: "0 0 14px 3px rgba(217,137,59,0.55), 0 0 50px 10px rgba(217,137,59,0.18)",
        }}
      />
    </div>
  );
}
