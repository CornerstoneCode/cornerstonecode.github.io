"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function CornerstoneFilm({ portrait = false }: { portrait?: boolean }) {
  const [play, setPlay] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const node = video.parentElement;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || document.hidden) video.pause();
        else if (video.paused && !video.ended) void video.play().catch(() => undefined);
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    const onHide = () => {
      if (document.hidden) video.pause();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [play]);

  return (
    <div className="relative h-full w-full bg-ink">
      <Image
        src={poster}
        alt=""
        fill
        sizes="100vw"
        className={`object-cover ${portrait ? "object-center" : "object-[70%_34%]"} ${play ? "opacity-0" : "opacity-100"}`}
      />
      {play ? (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover ${portrait ? "object-center" : "object-[70%_34%]"}`}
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
