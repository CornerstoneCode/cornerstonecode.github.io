"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, type ReactNode } from "react";
import { HERO_HUB, HERO_VISUAL_TEXT, heroNodes } from "@/components/connect/hero-nodes";

const HeroField = dynamic(() => import("@/components/connect/hero-field").then((mod) => mod.HeroField), {
  ssr: false,
});

export function HeroVisual() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) {
      return;
    }
    const frame = document.getElementById("connect-hero-visual");
    if (!frame) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div id="connect-hero-visual" aria-hidden="true" className="relative min-h-[420px] overflow-hidden border border-bone/15 bg-ink sm:min-h-[480px]">
        <Poster />
        {live ? <HeroField /> : null}
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(244,241,236,0.16) 0.5px, transparent 0.5px)",
            backgroundSize: "3px 3px",
          }}
        />
        <NodeCards />
        <div className="pointer-events-none absolute left-1/2 top-[46%] z-10 -translate-x-1/2 -translate-y-1/2">
          <div className="border border-bone/20 bg-ink/80 px-3 py-2 text-center">
            <p className="font-mono text-[10px] tracking-[0.18em] text-bone/50">HUB</p>
          </div>
        </div>
        {live ? null : <StaticReadout />}
      </div>
      <p className="sr-only">{HERO_VISUAL_TEXT}</p>
    </div>
  );
}

function Poster() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {heroNodes.map((node) => (
        <line
          key={node.id}
          x1={node.x * 100}
          y1={node.y * 100}
          x2={HERO_HUB.x * 100}
          y2={HERO_HUB.y * 100}
          stroke="#D9893B"
          strokeWidth="0.35"
          vectorEffect="non-scaling-stroke"
          className={node.mobile ? undefined : "hidden md:block"}
        />
      ))}
    </svg>
  );
}

function NodeCards() {
  return (
    <ul className="pointer-events-none absolute inset-0 z-10">
      {heroNodes.map((node) => (
        <li
          key={node.id}
          className={`absolute -translate-x-1/2 -translate-y-1/2 ${node.mobile ? "" : "hidden md:block"}`}
          style={{ left: `${node.x * 100}%`, top: `${node.y * 100}%` }}
        >
          <div className="flex items-center gap-2 border border-bone/15 bg-ink/80 px-2.5 py-1.5 backdrop-blur-md transition-colors duration-200 motion-reduce:transition-none">
            <NodeIcon id={node.id} />
            <span className="whitespace-nowrap text-xs font-medium tracking-wide text-bone">{node.label}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function StaticReadout() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink via-ink/80 to-transparent px-3 py-3 font-mono text-[11px] tracking-wide">
      <p>
        <span className="block text-bone/50">records synced</span>
        <span className="mt-1 block text-sm text-bone/80 tabular-nums">128,440</span>
      </p>
      <p className="text-right">
        <span className="block text-bone/50">events/min</span>
        <span className="mt-1 block text-sm text-bone tabular-nums">64</span>
      </p>
    </div>
  );
}

function NodeIcon({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 shrink-0 text-amber" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      {iconPath(id)}
    </svg>
  );
}

function iconPath(id: string): ReactNode {
  switch (id) {
    case "crm":
      return (
        <>
          <circle cx="8" cy="5" r="2" />
          <path d="M3.5 13c.6-2.2 2.3-3.2 4.5-3.2S12 10.8 12.5 13" />
        </>
      );
    case "erp":
      return <path d="M2.5 13.5h11M3.5 13.5V6.5L8 3l4.5 3.5v7M6.5 13.5v-3h3v3" />;
    case "hr":
      return (
        <>
          <rect x="3" y="2.5" width="10" height="11" />
          <path d="M6 2.5V4M10 2.5V4M3 6.5h10" />
        </>
      );
    case "commerce":
      return <path d="M3 5h10l-.8 7.5H3.8L3 5zM6 5V4a2 2 0 0 1 4 0v1" />;
    case "warehouse":
      return <path d="M2.5 6 8 3l5.5 3v7h-11V6zM6 13V9h4v4" />;
    case "ai":
      return (
        <>
          <circle cx="8" cy="8" r="2" />
          <path d="M8 2.5v2M8 11.5v2M2.5 8h2M11.5 8h2M4.2 4.2l1.4 1.4M10.4 10.4l1.4 1.4M11.8 4.2l-1.4 1.4M5.6 10.4l-1.4 1.4" />
        </>
      );
    case "database":
      return (
        <>
          <ellipse cx="8" cy="4" rx="4.5" ry="1.8" />
          <path d="M3.5 4v8c0 1 2 1.8 4.5 1.8s4.5-.8 4.5-1.8V4M3.5 8c0 1 2 1.8 4.5 1.8s4.5-.8 4.5-1.8" />
        </>
      );
    default:
      return (
        <>
          <path d="M4 2.5h5l3 3V13.5H4v-11z" />
          <path d="M9 2.5V6h3" />
        </>
      );
  }
}
