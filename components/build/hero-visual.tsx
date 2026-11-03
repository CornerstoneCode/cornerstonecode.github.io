"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HeroPoster } from "@/components/build/hero-poster";
import { BUILD_VISUAL_TEXT } from "@/lib/build";

const HeroCanvas = dynamic(() => import("@/components/build/hero-canvas").then((mod) => mod.HeroCanvas), {
  ssr: false,
});

export function HeroVisual() {
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const frame = document.getElementById("build-hero-visual");
    if (!frame) return;

    let cancelled = false;
    let idle = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || cancelled || reduce.matches) return;
        observer.disconnect();
        idle = window.requestIdleCallback(
          () => {
            if (!cancelled && !reduce.matches) setLive(true);
          },
          { timeout: 700 },
        );
      },
      { rootMargin: "120px" },
    );
    observer.observe(frame);

    return () => {
      cancelled = true;
      observer.disconnect();
      if (idle) window.cancelIdleCallback(idle);
    };
  }, []);

  return (
    <div className="h-full">
      <div id="build-hero-visual" aria-hidden="true" className="relative h-full min-h-[420px] overflow-hidden bg-ink">
        {ready ? null : <HeroPoster />}
        {live ? <HeroCanvas onReady={() => setReady(true)} /> : null}
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(244,241,236,0.18) 0.5px, transparent 0.5px)",
            backgroundSize: "3px 3px",
          }}
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[2] hidden w-16 bg-gradient-to-r from-ink to-transparent lg:block" />
      </div>
      <p className="sr-only">{BUILD_VISUAL_TEXT}</p>
    </div>
  );
}
