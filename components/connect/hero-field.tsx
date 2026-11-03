"use client";

import { useEffect, useRef, useState } from "react";
import { HERO_HUB, heroNodes } from "@/components/connect/hero-nodes";

type Point = { x: number; y: number };

function quad(t: number, p0: Point, p1: Point, p2: Point): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

function makeSprite(): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 48;
  sprite.height = 48;
  const ctx = sprite.getContext("2d");
  if (!ctx) {
    return sprite;
  }
  const glow = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  glow.addColorStop(0, "rgba(244,241,236,0.95)");
  glow.addColorStop(0.22, "rgba(217,137,59,0.9)");
  glow.addColorStop(0.55, "rgba(217,137,59,0.25)");
  glow.addColorStop(1, "rgba(217,137,59,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 48, 48);
  return sprite;
}

export function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runningRef = useRef(false);
  const [records, setRecords] = useState(128440);
  const [rate, setRate] = useState(64);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const sprite = makeSprite();
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    let looping = false;
    let frameId = 0;

    const resize = () => {
      const mobile = mobileQuery.matches;
      const dpr = Math.min(mobile ? 1.25 : 1.75, window.devicePixelRatio || 1);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      frameId = 0;
      if (!runningRef.current) {
        looping = false;
        return;
      }
      const mobile = mobileQuery.matches;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const nodes = heroNodes.filter((node) => (mobile ? node.mobile : true));
        const particles = mobile ? 1 : 2;
      const hub = { x: width * HERO_HUB.x, y: height * HERO_HUB.y };
      const time = now / 1000;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#14110f";
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.strokeStyle = "rgba(244,241,236,0.05)";
      ctx.lineWidth = 1;
      const gap = mobile ? 40 : 28;
      for (let x = gap / 2; x < width; x += gap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = gap / 2; y < height; y += gap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      const pulse = 0.92 + Math.sin(time * 0.9) * 0.08;
      const hubGlow = ctx.createRadialGradient(hub.x, hub.y, 2, hub.x, hub.y, 52 * pulse);
      hubGlow.addColorStop(0, "rgba(244,241,236,0.55)");
      hubGlow.addColorStop(0.28, "rgba(217,137,59,0.28)");
      hubGlow.addColorStop(1, "rgba(217,137,59,0)");
      ctx.fillStyle = hubGlow;
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 52 * pulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineCap = "round";
      nodes.forEach((node, index) => {
        const origin = { x: node.x * width, y: node.y * height };
        const midX = (origin.x + hub.x) / 2;
        const midY = (origin.y + hub.y) / 2;
        const dx = hub.x - origin.x;
        const dy = hub.y - origin.y;
        const length = Math.hypot(dx, dy) || 1;
        const bend = mobile ? 12 : 22;
        const control = { x: midX + (-dy / length) * bend, y: midY + (dx / length) * bend };
        const layers: readonly [number, number][] = mobile
          ? [
              [3.5, 0.08],
              [1, 0.45],
            ]
          : [
              [6, 0.05],
              [1.15, 0.42],
            ];
        for (const [lineWidth, alpha] of layers) {
          ctx.beginPath();
          ctx.moveTo(origin.x, origin.y);
          ctx.quadraticCurveTo(control.x, control.y, hub.x, hub.y);
          ctx.strokeStyle = `rgba(217,137,59,${alpha})`;
          ctx.lineWidth = lineWidth;
          ctx.stroke();
        }
        for (let particle = 0; particle < particles; particle += 1) {
          const speed = 0.16 + (particle % 3) * 0.05;
          const offset = (index * 0.17 + particle * 0.31) % 1;
          const t = (time * speed + offset) % 1;
          const point = quad(t, origin, control, hub);
          const size = mobile ? 10 : 14;
          ctx.drawImage(sprite, point.x - size / 2, point.y - size / 2, size, size);
        }
      });

      const vignette = ctx.createRadialGradient(width / 2, height / 2, width * 0.2, width / 2, height / 2, width * 0.72);
      vignette.addColorStop(0, "rgba(20,17,15,0)");
      vignette.addColorStop(1, "rgba(20,17,15,0.35)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);

      frameId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (looping || !runningRef.current) {
        return;
      }
      looping = true;
      frameId = requestAnimationFrame(draw);
    };

    const setRunning = (value: boolean) => {
      runningRef.current = value;
      if (value) {
        start();
      }
    };

    resize();
    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(parent);

    let onScreen = false;
    const intersection = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry?.isIntersecting === true;
        setRunning(onScreen && !document.hidden);
      },
      { threshold: 0.12 },
    );
    intersection.observe(parent);

    const onVisibility = () => {
      setRunning(onScreen && !document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onMobile = () => resize();
    mobileQuery.addEventListener("change", onMobile);

    const ticks = window.setInterval(() => {
      if (!runningRef.current) {
        return;
      }
      setRecords((value) => value + 1 + (Math.floor(Date.now() / 400) % 3));
      setRate(42 + (Math.floor(Date.now() / 800) % 28));
    }, 700);

    return () => {
      runningRef.current = false;
      looping = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      mobileQuery.removeEventListener("change", onMobile);
      window.clearInterval(ticks);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-ink via-ink/75 to-transparent px-3 py-3 font-mono text-[11px] tracking-wide">
        <p>
          <span className="block text-bone/50">records synced</span>
          <span className="mt-1 block text-sm text-bone/80 tabular-nums">{records.toLocaleString("en-US")}</span>
        </p>
        <p className="text-right">
          <span className="block text-bone/50">events/min</span>
          <span className="mt-1 block text-sm text-bone tabular-nums">{rate}</span>
        </p>
      </div>
    </>
  );
}

