export type PathPoint = {
  x: number;
  y: number;
  tx: number;
  ty: number;
  flow: number;
};

function pushLine(out: PathPoint[], x1: number, y1: number, x2: number, y2: number, steps: number, flow = 0) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  for (let i = 0; i < steps; i += 1) {
    const t = steps === 1 ? 0 : i / (steps - 1);
    out.push({ x: x1 + dx * t, y: y1 + dy * t, tx: dx / length, ty: dy / length, flow });
  }
}

function pushArc(
  out: PathPoint[],
  cx: number,
  cy: number,
  radius: number,
  a0: number,
  a1: number,
  steps: number,
) {
  for (let i = 0; i < steps; i += 1) {
    const t = steps === 1 ? 0 : i / (steps - 1);
    const angle = a0 + (a1 - a0) * t;
    out.push({
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
      tx: -Math.sin(angle),
      ty: Math.cos(angle),
      flow: 0,
    });
  }
}

function pushRoundRect(out: PathPoint[], x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  pushLine(out, x + radius, y, x + w - radius, y, 14);
  pushArc(out, x + w - radius, y + radius, radius, -Math.PI / 2, 0, 5);
  pushLine(out, x + w, y + radius, x + w, y + h - radius, 16);
  pushArc(out, x + w - radius, y + h - radius, radius, 0, Math.PI / 2, 5);
  pushLine(out, x + w - radius, y + h, x + radius, y + h, 14);
  pushArc(out, x + radius, y + h - radius, radius, Math.PI / 2, Math.PI, 5);
  pushLine(out, x, y + h - radius, x, y + radius, 16);
  pushArc(out, x + radius, y + radius, radius, Math.PI, Math.PI * 1.5, 5);
}

function pushCubic(
  out: PathPoint[],
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
  steps: number,
) {
  for (let i = 0; i < steps; i += 1) {
    const t = steps === 1 ? 0 : i / (steps - 1);
    const u = 1 - t;
    const x = u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3;
    const y = u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3;
    const dx = 3 * u * u * (x1 - x0) + 6 * u * t * (x2 - x1) + 3 * t * t * (x3 - x2);
    const dy = 3 * u * u * (y1 - y0) + 6 * u * t * (y2 - y1) + 3 * t * t * (y3 - y2);
    const length = Math.hypot(dx, dy) || 1;
    out.push({ x, y, tx: dx / length, ty: dy / length, flow: 1 });
  }
}

/** Local 0–1 layout of a bespoke application outline. y grows downward, matching the still. */
export function systemOutline(): PathPoint[] {
  const out: PathPoint[] = [];
  pushRoundRect(out, 0.02, 0.04, 0.96, 0.92, 0.035);
  pushLine(out, 0.12, 0.12, 0.12, 0.88, 36);
  for (let i = 0; i < 5; i += 1) {
    const y = 0.22 + i * 0.13;
    pushLine(out, 0.06, y, 0.18, y, 7);
  }
  pushLine(out, 0.24, 0.16, 0.94, 0.16, 24);
  pushRoundRect(out, 0.24, 0.24, 0.7, 0.3, 0.02);
  pushLine(out, 0.3, 0.32, 0.62, 0.32, 12);
  pushLine(out, 0.3, 0.38, 0.52, 0.38, 10);
  pushLine(out, 0.3, 0.44, 0.7, 0.44, 12);
  pushRoundRect(out, 0.24, 0.6, 0.32, 0.3, 0.02);
  pushRoundRect(out, 0.6, 0.6, 0.34, 0.3, 0.02);
  pushCubic(out, 0.78, 0.36, 0.9, 0.5, 0.72, 0.58, 0.76, 0.74, 40);
  return out;
}
