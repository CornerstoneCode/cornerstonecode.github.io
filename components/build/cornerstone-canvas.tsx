"use client";

import { useEffect, useRef, useState } from "react";

export function CornerstoneCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    if (reduce.matches || !desktop.matches) return;
    let cancelled = false;
    const idle = window.requestIdleCallback(() => {
      if (!cancelled) setLive(true);
    }, { timeout: 900 });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(idle);
    };
  }, []);

  useEffect(() => {
    if (!live || !canvas.current) return;
    const node = canvas.current;
    let dispose = () => {};
    let cancelled = false;
    import("@/components/build/cornerstone-scene").then((mod) => {
      if (cancelled) return;
      dispose = mod.mountCornerstone(node, () => setReady(true));
    });
    return () => {
      cancelled = true;
      dispose();
    };
  }, [live]);

  return (
    <canvas
      ref={canvas}
      className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
    />
  );
}
