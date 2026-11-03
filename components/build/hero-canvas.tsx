"use client";

import { useLayoutEffect, useRef } from "react";
import { CHART_HEIGHTS, desktopPhone, desktopWindow, mobilePhone, type Frame } from "@/components/build/scene";

const DURATION = 15000;
const INK = "#14110f";
const AMBER = "217,137,59";
const BONE = "244,241,236";

type Particle = {
  x: number;
  y: number;
  v: number;
  phase: number;
  size: number;
};

type Rect = { x: number; y: number; w: number; h: number };

function clamp01(value: number) {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function ease(value: number) {
  return 1 - (1 - value) ** 3;
}

function span(progress: number, start: number, end: number) {
  return ease(clamp01((progress - start) / (end - start)));
}

function part(progress: number, index: number, count: number) {
  const width = 0.62;
  const start = (index / count) * (1 - width);
  return span(progress, start, start + width);
}

function place(frame: Frame, width: number, height: number): Rect {
  return {
    x: frame.x * width,
    y: frame.y * height,
    w: frame.w * width,
    h: frame.h * height,
  };
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, radius: number) {
  const r = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function strokeAmount(ctx: CanvasRenderingContext2D, amount: number, length: number) {
  if (amount <= 0.01) return;
  ctx.setLineDash([Math.max(1, length * Math.min(1, amount)), length + 4]);
  ctx.stroke();
  ctx.setLineDash([]);
}

function makeSprite() {
  const sprite = document.createElement("canvas");
  sprite.width = 48;
  sprite.height = 48;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const glow = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  glow.addColorStop(0, "rgba(244,241,236,0.95)");
  glow.addColorStop(0.2, `rgba(${AMBER},0.9)`);
  glow.addColorStop(0.55, `rgba(${AMBER},0.22)`);
  glow.addColorStop(1, `rgba(${AMBER},0)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 48, 48);
  return sprite;
}

function paintBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number, mobile: boolean) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = `rgba(${BONE},0.045)`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  const gap = mobile ? 40 : 28;
  for (let x = gap; x < width; x += gap) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = gap; y < height; y += gap) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  const vanishX = width * 0.5;
  const vanishY = height * (mobile ? 0.2 : 0.14);
  ctx.strokeStyle = `rgba(${BONE},0.07)`;
  ctx.beginPath();
  const lines = mobile ? 7 : 12;
  for (let index = 0; index <= lines; index += 1) {
    const x = (index / lines) * width;
    ctx.moveTo(x, height);
    ctx.lineTo(vanishX + (x - vanishX) * 0.1, vanishY);
  }
  ctx.stroke();

  const glow = ctx.createRadialGradient(width * 0.55, height * 0.92, 8, width * 0.55, height * 0.92, width * 0.48);
  glow.addColorStop(0, `rgba(${AMBER},0.16)`);
  glow.addColorStop(1, `rgba(${AMBER},0)`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
}

function drawWindow(ctx: CanvasRenderingContext2D, rect: Rect, line: number, fill: number) {
  const radius = 16;
  ctx.save();
  ctx.translate(8, 14);
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fill();
  ctx.restore();

  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  if (fill > 0.02) {
    ctx.fillStyle = `rgba(28,25,22,${0.94 * fill})`;
    ctx.fill();
  }
  ctx.strokeStyle = `rgba(${BONE},0.28)`;
  ctx.lineWidth = 1;
  strokeAmount(ctx, line, 2 * (rect.w + rect.h));

  ctx.save();
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  ctx.clip();

  const chrome = Math.max(32, rect.h * 0.09);
  ctx.strokeStyle = `rgba(${BONE},${0.15 * line})`;
  ctx.beginPath();
  ctx.moveTo(rect.x, rect.y + chrome);
  ctx.lineTo(rect.x + rect.w * line, rect.y + chrome);
  ctx.stroke();

  const dots = [AMBER, BONE, BONE];
  dots.forEach((color, index) => {
    const dot = part(fill, index, 3);
    if (dot <= 0) return;
    ctx.beginPath();
    ctx.arc(rect.x + 18 + index * 12, rect.y + chrome / 2, 3.2, 0, Math.PI * 2);
    ctx.fillStyle = color === AMBER ? `rgba(${AMBER},${dot})` : `rgba(${BONE},${0.35 * dot})`;
    ctx.fill();
  });
  const title = part(fill, 2, 4);
  if (title > 0) {
    ctx.fillStyle = `rgba(${BONE},${0.22 * title})`;
    ctx.fillRect(rect.x + 64, rect.y + chrome / 2 - 2, 72, 4);
  }

  const side = rect.w * 0.22;
  ctx.strokeStyle = `rgba(${BONE},${0.15 * line})`;
  ctx.beginPath();
  ctx.moveTo(rect.x + side, rect.y + chrome);
  ctx.lineTo(rect.x + side, rect.y + chrome + (rect.h - chrome) * line);
  ctx.stroke();

  for (let index = 0; index < 5; index += 1) {
    const item = part(fill, index, 5);
    if (item <= 0) continue;
    const y = rect.y + chrome + 22 + index * 28;
    if (index === 0) {
      ctx.fillStyle = `rgba(${AMBER},${item})`;
      ctx.fillRect(rect.x + 8, y - 6, 2, 16);
    }
    ctx.fillStyle = index === 0 ? `rgba(${AMBER},${item})` : `rgba(${BONE},${0.3 * item})`;
    ctx.fillRect(rect.x + 16, y - 5, 10, 10);
    ctx.fillStyle = `rgba(${BONE},${0.35 * item})`;
    ctx.fillRect(rect.x + 32, y - 2, 28 + (index % 3) * 10, 4);
  }

  const contentX = rect.x + side;
  const contentY = rect.y + chrome;
  const contentW = rect.w - side;
  const contentH = rect.h - chrome;
  const pad = Math.max(10, contentW * 0.04);
  const gap = pad * 0.65;
  const cardH = Math.max(36, contentH * 0.2);
  const cardW = (contentW - pad * 2 - gap * 2) / 3;

  for (let index = 0; index < 3; index += 1) {
    const cardLine = part(line, index, 3);
    const cardFill = part(fill, index, 3);
    const x = contentX + pad + index * (cardW + gap);
    const y = contentY + pad;
    roundRect(ctx, x, y, cardW, cardH, 6);
    if (cardFill > 0.02) {
      ctx.fillStyle = `rgba(${BONE},${0.04 * cardFill})`;
      ctx.fill();
    }
    ctx.strokeStyle = `rgba(${BONE},0.16)`;
    strokeAmount(ctx, cardLine, 2 * (cardW + cardH));
    if (cardFill > 0.05) {
      ctx.fillStyle = `rgba(${BONE},${0.35 * cardFill})`;
      ctx.fillRect(x + 8, y + 10, 28, 4);
      ctx.fillStyle = index === 1 ? `rgba(${AMBER},${cardFill})` : `rgba(${BONE},${0.25 * cardFill})`;
      ctx.fillRect(x + 8, y + cardH - 14, cardW * (0.45 + index * 0.12) * cardFill, 4);
    }
  }

  const rowsH = Math.max(48, contentH * 0.22);
  const chartX = contentX + pad;
  const chartY = contentY + pad + cardH + gap;
  const chartW = contentW - pad * 2;
  const chartH = Math.max(40, contentH - pad * 2 - cardH - gap * 2 - rowsH);
  const chartLine = part(line, 1, 2);
  const chartFill = part(fill, 1, 2);
  roundRect(ctx, chartX, chartY, chartW, chartH, 6);
  ctx.strokeStyle = `rgba(${BONE},0.16)`;
  strokeAmount(ctx, chartLine, 2 * (chartW + chartH));

  if (chartFill > 0.02) {
    const inner = 10;
    const barGap = 6;
    const barW = (chartW - inner * 2 - barGap * (CHART_HEIGHTS.length - 1)) / CHART_HEIGHTS.length;
    CHART_HEIGHTS.forEach((height, index) => {
      const grown = height * chartFill;
      const barH = (chartH - inner * 2) * grown;
      const x = chartX + inner + index * (barW + barGap);
      const y = chartY + chartH - inner - barH;
      ctx.fillStyle = index === 5 ? `rgba(${AMBER},${0.95 * chartFill})` : `rgba(${BONE},${0.3 * chartFill})`;
      ctx.fillRect(x, y, barW, barH);
    });
  }

  for (let index = 0; index < 3; index += 1) {
    const row = part(fill, index + 1, 4);
    if (row <= 0) continue;
    const y = chartY + chartH + gap + index * (rowsH / 3);
    ctx.beginPath();
    ctx.arc(chartX + 6, y + 4, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${BONE},${0.4 * row})`;
    ctx.fill();
    ctx.fillStyle = `rgba(${BONE},${0.22 * row})`;
    ctx.fillRect(chartX + 16, y + 2, chartW * 0.62, 4);
    ctx.fillStyle = `rgba(${BONE},${0.14 * row})`;
    ctx.fillRect(chartX + chartW - 36, y + 2, 28, 4);
  }

  ctx.restore();
}

function drawPhone(ctx: CanvasRenderingContext2D, rect: Rect, line: number, fill: number) {
  const radius = Math.min(28, rect.w * 0.16);
  ctx.save();
  ctx.translate(6, 12);
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.fill();
  ctx.restore();

  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  if (fill > 0.02) {
    ctx.fillStyle = `rgba(28,25,22,${0.96 * fill})`;
    ctx.fill();
  }
  ctx.strokeStyle = `rgba(${BONE},0.32)`;
  ctx.lineWidth = 1;
  strokeAmount(ctx, line, 2 * (rect.w + rect.h));

  ctx.save();
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius);
  ctx.clip();

  const notch = part(fill, 0, 3);
  if (notch > 0) {
    ctx.fillStyle = `rgba(${BONE},${0.3 * notch})`;
    const notchW = rect.w * 0.28;
    ctx.fillRect(rect.x + (rect.w - notchW) / 2, rect.y + 12, notchW, 4);
  }

  const pad = rect.w * 0.08;
  const cardY = rect.y + rect.h * 0.1;
  const cardH = rect.h * 0.12;
  const cardW = (rect.w - pad * 2 - 8) / 2;
  for (let index = 0; index < 2; index += 1) {
    const cardFill = part(fill, index, 3);
    const cardLine = part(line, index, 3);
    const x = rect.x + pad + index * (cardW + 8);
    roundRect(ctx, x, cardY, cardW, cardH, 6);
    if (cardFill > 0.02) {
      ctx.fillStyle = `rgba(${BONE},${0.04 * cardFill})`;
      ctx.fill();
    }
    ctx.strokeStyle = `rgba(${BONE},0.16)`;
    strokeAmount(ctx, cardLine, 2 * (cardW + cardH));
    if (cardFill > 0.05) {
      ctx.fillStyle = `rgba(${BONE},${0.35 * cardFill})`;
      ctx.fillRect(x + 8, cardY + 8, 22, 3);
      ctx.fillStyle = index === 0 ? `rgba(${AMBER},${cardFill})` : `rgba(${BONE},${0.25 * cardFill})`;
      ctx.fillRect(x + 8, cardY + cardH - 12, cardW * 0.55 * cardFill, 3);
    }
  }

  const chartX = rect.x + pad;
  const chartY = cardY + cardH + 10;
  const chartW = rect.w - pad * 2;
  const chartH = rect.h * 0.34;
  roundRect(ctx, chartX, chartY, chartW, chartH, 6);
  ctx.strokeStyle = `rgba(${BONE},0.16)`;
  strokeAmount(ctx, part(line, 1, 2), 2 * (chartW + chartH));
  const chartFill = part(fill, 1, 2);
  if (chartFill > 0.02) {
    const inner = 8;
    const barGap = 4;
    const barW = (chartW - inner * 2 - barGap * (CHART_HEIGHTS.length - 1)) / CHART_HEIGHTS.length;
    CHART_HEIGHTS.forEach((height, index) => {
      const barH = (chartH - inner * 2) * height * chartFill;
      const x = chartX + inner + index * (barW + barGap);
      ctx.fillStyle = index === 5 ? `rgba(${AMBER},${0.95 * chartFill})` : `rgba(${BONE},${0.3 * chartFill})`;
      ctx.fillRect(x, chartY + chartH - inner - barH, barW, barH);
    });
  }

  for (let index = 0; index < 3; index += 1) {
    const row = part(fill, index, 3);
    if (row <= 0) continue;
    const y = chartY + chartH + 16 + index * 16;
    ctx.beginPath();
    ctx.arc(rect.x + pad + 4, y, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${BONE},${0.4 * row})`;
    ctx.fill();
    ctx.fillRect(rect.x + pad + 12, y - 1.5, (rect.w - pad * 2 - 16) * row, 3);
  }

  ctx.restore();
}

function perimeter(rect: Rect): { x: number; y: number }[] {
  return [
    { x: rect.x, y: rect.y },
    { x: rect.x + rect.w, y: rect.y },
    { x: rect.x + rect.w, y: rect.y + rect.h },
    { x: rect.x, y: rect.y + rect.h },
    { x: rect.x, y: rect.y },
  ];
}

function travel(points: { x: number; y: number }[], amount: number) {
  let total = 0;
  const lengths: number[] = [];
  for (let index = 1; index < points.length; index += 1) {
    const length = Math.hypot(points[index].x - points[index - 1].x, points[index].y - points[index - 1].y);
    lengths.push(length);
    total += length;
  }
  let dist = clamp01(amount) * total;
  for (let index = 0; index < lengths.length; index += 1) {
    const length = lengths[index] ?? 0;
    const current = points[index];
    const next = points[index + 1];
    if (!current || !next) break;
    if (dist <= length) {
      const t = length === 0 ? 0 : dist / length;
      return { x: current.x + (next.x - current.x) * t, y: current.y + (next.y - current.y) * t };
    }
    dist -= length;
  }
  return points[points.length - 1] ?? { x: 0, y: 0 };
}

function drawTrace(
  ctx: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  rect: Rect,
  amount: number,
  mobile: boolean,
) {
  if (amount < 0) return;
  const size = mobile ? 10 : 16;
  for (let step = 6; step >= 0; step -= 1) {
    const point = travel(perimeter(rect), amount - step * 0.012);
    const scale = size * (1 - step * 0.08);
    ctx.globalAlpha = 0.9 - step * 0.12;
    ctx.drawImage(sprite, point.x - scale / 2, point.y - scale / 2, scale, scale);
  }
  ctx.globalAlpha = 1;
}

function phases(progress: number) {
  return {
    line: span(progress, 0.02, 0.34),
    fill: span(progress, 0.2, 0.58),
    trace: progress > 0.5 && progress < 0.8 ? span(progress, 0.5, 0.8) : -1,
    scan: progress > 0.68 && progress < 0.9 ? (progress - 0.68) / 0.22 : -1,
    fade: progress > 0.9 ? span(progress, 0.9, 1) : 0,
  };
}

export function HeroCanvas({ onReady }: { onReady?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadyRef = useRef(onReady);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprite = makeSprite();
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const runningRef = { current: false };
    let looping = false;
    let frameId = 0;
    let last = 0;
    let readySent = false;
    let particles: Particle[] = [];
    let backdrop: HTMLCanvasElement | null = null;
    let backdropKey = "";
    const epoch = performance.now() - DURATION * 0.78;

    const resize = () => {
      const mobile = mobileQuery.matches;
      const dpr = Math.min(mobile ? 1.15 : 1.5, window.devicePixelRatio || 1);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const key = `${Math.round(width)}x${Math.round(height)}:${mobile ? 1 : 0}:${dpr}`;
      if (key !== backdropKey) {
        backdropKey = key;
        backdrop = document.createElement("canvas");
        backdrop.width = canvas.width;
        backdrop.height = canvas.height;
        const back = backdrop.getContext("2d");
        if (back) {
          back.setTransform(dpr, 0, 0, dpr, 0, 0);
          paintBackdrop(back, width, height, mobile);
        }
      }
      const count = mobile ? 5 : 14;
      particles = Array.from({ length: count }, (_, index) => ({
        x: ((index * 97) % Math.max(1, width)),
        y: ((index * 53) % Math.max(1, height)),
        v: 0.012 + (index % 4) * 0.006,
        phase: index * 0.7,
        size: index % 3 === 0 ? 12 : 8,
      }));
    };

    const paint = (now: number) => {
      const dt = last === 0 ? 16 : Math.min(48, now - last);
      last = now;

      const mobile = mobileQuery.matches;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (backdrop) {
        ctx.drawImage(backdrop, 0, 0, width, height);
      } else {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, width, height);
      }

      const progress = ((now - epoch) % DURATION) / DURATION;
      const scene = phases(progress);
      const phoneProgress = progress < 0.06 ? 0 : progress - 0.06;
      const phoneScene = phases(phoneProgress);
      const alpha = 1 - scene.fade;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      if (!mobile) {
        drawWindow(ctx, place(desktopWindow, width, height), scene.line, scene.fill);
      }
      const phone = place(mobile ? mobilePhone : desktopPhone, width, height);
      drawPhone(ctx, phone, mobile ? scene.line : phoneScene.line, mobile ? scene.fill : phoneScene.fill);
      ctx.restore();

      if (scene.trace >= 0 && alpha > 0.4) {
        const target = mobile ? phone : place(desktopWindow, width, height);
        drawTrace(ctx, sprite, target, scene.trace, mobile);
      }

      if (scene.scan >= 0 && !mobile && alpha > 0.5) {
        const win = place(desktopWindow, width, height);
        const y = win.y + scene.scan * win.h;
        ctx.strokeStyle = `rgba(${AMBER},${0.28 * alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(win.x + 1, y);
        ctx.lineTo(win.x + win.w - 1, y);
        ctx.stroke();
      }

      for (const particle of particles) {
        particle.y -= particle.v * dt;
        if (particle.y < -12) particle.y = height + 8;
        const x = particle.x + Math.sin(now / 900 + particle.phase) * 8;
        const size = mobile ? particle.size * 0.7 : particle.size;
        ctx.globalAlpha = 0.75;
        ctx.drawImage(sprite, x - size / 2, particle.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      if (!readySent && width > 2 && height > 2) {
        readySent = true;
        onReadyRef.current?.();
      }
    };

    const draw = (now: number) => {
      frameId = 0;
      if (!runningRef.current) {
        looping = false;
        return;
      }
      const minDelta = mobileQuery.matches ? 34 : 16;
      if (last !== 0 && now - last < minDelta) {
        frameId = requestAnimationFrame(draw);
        return;
      }
      paint(now);
      frameId = requestAnimationFrame(draw);
    };

    const start = () => {
      if (looping || !runningRef.current) return;
      looping = true;
      frameId = requestAnimationFrame(draw);
    };

    const setRunning = (value: boolean) => {
      runningRef.current = value;
      if (value) start();
    };

    resize();
    paint(performance.now());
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
      { threshold: 0.08 },
    );
    intersection.observe(parent);

    const onVisibility = () => {
      setRunning(onScreen && !document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    const onMobile = () => resize();
    mobileQuery.addEventListener("change", onMobile);

    return () => {
      runningRef.current = false;
      looping = false;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      mobileQuery.removeEventListener("change", onMobile);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}
