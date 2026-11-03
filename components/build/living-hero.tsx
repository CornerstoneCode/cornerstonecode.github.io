"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { HeroStill } from "@/components/build/hero-still";
import { BUILD_VISUAL_TEXT } from "@/lib/build";

const FieldCanvas = dynamic(() => import("@/components/build/field-canvas").then((mod) => mod.FieldCanvas), {
  ssr: false,
});

export function LivingHero() {
  return <FieldHero mode="system" description={BUILD_VISUAL_TEXT} />;
}

export function FieldHero({ mode, description }: { mode: "system" | "compiler"; description: string }) {
  const scrollRef = useRef(0);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const outer = document.getElementById("build-hero");
    if (!outer) return;

    const measure = () => {
      const total = outer.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-outer.getBoundingClientRect().top, 0), Math.max(total, 0));
      scrollRef.current = total > 0 ? passed / total : 0;
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);

    let idle = 0;
    let cancelled = false;
    if (!reduce.matches) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting || cancelled) return;
          observer.disconnect();
          idle = window.requestIdleCallback(() => {
            if (!cancelled) setLive(true);
          }, { timeout: 800 });
        },
        { rootMargin: "120px" },
      );
      observer.observe(outer);
      return () => {
        cancelled = true;
        observer.disconnect();
        if (idle) window.cancelIdleCallback(idle);
        window.removeEventListener("scroll", measure);
        window.removeEventListener("resize", measure);
      };
    }

    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      <div className="absolute inset-0" aria-hidden="true">
        <HeroStill mode={mode} />
        {live ? (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
            <FieldCanvas mode={mode} scrollRef={scrollRef} onReady={() => setReady(true)} />
          </div>
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-soft-light"
          style={{
            backgroundImage: "radial-gradient(rgba(244,241,236,0.45) 0.5px, transparent 0.5px)",
            backgroundSize: "3px 3px",
          }}
        />
      </div>
      <p className="sr-only">{description}</p>
    </>
  );
}
