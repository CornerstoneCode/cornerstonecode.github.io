import type { CSSProperties } from "react";
import { CHART_HEIGHTS, desktopPhone, desktopWindow, mobilePhone, type Frame } from "@/components/build/scene";

function placed(frame: Frame): CSSProperties {
  return {
    left: `${frame.x * 100}%`,
    top: `${frame.y * 100}%`,
    width: `${frame.w * 100}%`,
    height: `${frame.h * 100}%`,
  };
}

function Backdrop() {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,241,236,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(244,241,236,0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => {
          const x = (index / 8) * 100;
          return (
            <line
              key={x}
              x1={x}
              y1="100"
              x2={50 + (x - 50) * 0.12}
              y2="22"
              stroke="rgba(244,241,236,0.08)"
              strokeWidth="0.2"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <div className="absolute inset-x-[8%] bottom-[4%] h-24 bg-[radial-gradient(ellipse_at_center,rgba(217,137,59,0.16),transparent_70%)]" />
    </>
  );
}

function WindowFace() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-bone/25 bg-[#1c1916]/90 shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
      <div className="flex h-10 shrink-0 items-center gap-1.5 border-b border-bone/15 px-4">
        <span className="size-2 rounded-full bg-amber" />
        <span className="size-2 rounded-full bg-bone/35" />
        <span className="size-2 rounded-full bg-bone/20" />
        <span className="ml-3 h-1.5 w-24 rounded-full bg-bone/20" />
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[22%_1fr]">
        <div className="flex flex-col gap-3 border-r border-bone/15 px-3 py-4">
          {["w-14", "w-10", "w-12", "w-8", "w-11"].map((width, index) => (
            <div key={width} className="flex items-center gap-2">
              <span className={`h-4 w-0.5 ${index === 0 ? "bg-amber" : "bg-transparent"}`} />
              <span className={`size-3 rounded-[3px] ${index === 0 ? "bg-amber" : "bg-bone/30"}`} />
              <span className={`h-1.5 rounded-full bg-bone/35 ${width}`} />
            </div>
          ))}
        </div>
        <div className="flex min-h-0 flex-col gap-2.5 p-3">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((index) => (
              <div key={index} className="rounded-md border border-bone/15 bg-bone/[0.04] px-2 py-2">
                <div className="h-1.5 w-8 rounded-full bg-bone/35" />
                <div
                  className={`mt-3 h-1.5 rounded-full ${index === 1 ? "bg-amber" : "bg-bone/25"}`}
                  style={{ width: `${58 + index * 14}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex min-h-16 flex-1 items-end gap-1.5 rounded-md border border-bone/15 px-2.5 pb-2.5 pt-3">
            {CHART_HEIGHTS.map((height, index) => (
              <div
                key={height}
                className={`flex-1 rounded-[2px] ${index === 5 ? "bg-amber" : "bg-bone/30"}`}
                style={{ height: `${height * 100}%` }}
              />
            ))}
          </div>
          <div className="space-y-2 pb-1">
            {[0, 1, 2].map((index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-bone/40" />
                <span className="h-1.5 flex-1 rounded-full bg-bone/20" />
                <span className="h-1.5 w-8 rounded-full bg-bone/15" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneFace() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-bone/30 bg-[#1c1916]/95 p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.5)]">
      <div className="mx-auto mt-1 h-1 w-10 rounded-full bg-bone/30" />
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        {[0, 1].map((index) => (
          <div key={index} className="rounded-md border border-bone/15 bg-bone/[0.04] px-2 py-2">
            <div className="h-1.5 w-6 rounded-full bg-bone/35" />
            <div className={`mt-2 h-1.5 rounded-full ${index === 0 ? "bg-amber" : "bg-bone/25"}`} />
          </div>
        ))}
      </div>
      <div className="mt-2 flex min-h-0 flex-1 items-end gap-1 rounded-md border border-bone/15 px-2 pb-2 pt-2">
        {CHART_HEIGHTS.map((height, index) => (
          <div
            key={height}
            className={`flex-1 rounded-[2px] ${index === 5 ? "bg-amber" : "bg-bone/30"}`}
            style={{ height: `${height * 100}%` }}
          />
        ))}
      </div>
      <div className="space-y-2 px-1 py-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-bone/40" />
            <span className="h-1.5 flex-1 rounded-full bg-bone/25" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Scene({ window, phone }: { window?: Frame; phone: Frame }) {
  return (
    <div className="absolute inset-0 bg-ink">
      <Backdrop />
      {window ? (
        <div className="absolute" style={placed(window)}>
          <WindowFace />
        </div>
      ) : null}
      <div className="absolute" style={placed(phone)}>
        <PhoneFace />
      </div>
    </div>
  );
}

export function HeroPoster() {
  return (
    <>
      <div className="absolute inset-0 hidden md:block">
        <Scene window={desktopWindow} phone={desktopPhone} />
      </div>
      <div className="absolute inset-0 md:hidden">
        <Scene phone={mobilePhone} />
      </div>
    </>
  );
}
