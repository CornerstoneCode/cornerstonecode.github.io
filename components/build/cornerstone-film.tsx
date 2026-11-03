"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function CornerstoneFilm({ portrait = false }: { portrait?: boolean }) {
  const [play, setPlay] = useState(false);
  const poster = portrait ? "/build/cornerstone-mobile.jpg" : "/build/cornerstone.jpg";
  const mp4 = portrait ? "/build/cornerstone-mobile.mp4" : "/build/cornerstone.mp4";
  const webm = portrait ? "/build/cornerstone-mobile.webm" : "/build/cornerstone.webm";

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setPlay(true);
    };
    const idle = window.requestIdleCallback(start, { timeout: 1200 });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(idle);
    };
  }, []);

  return (
    <div className="relative h-full w-full bg-ink">
      <Image src={poster} alt="" fill sizes="60vw" className={`object-cover object-right ${play ? "opacity-0" : "opacity-100"}`} />
      {play ? (
        <video
          className="absolute inset-0 h-full w-full object-cover object-right"
          autoPlay
          muted
          playsInline
          poster={poster}
          preload="none"
        >
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
