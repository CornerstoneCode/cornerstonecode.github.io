"use client";

import { useEffect, useId, useRef } from "react";
import type { SelectedSystem } from "@/components/connect/connect-state";
import { anySystems } from "@/lib/systems";

const VB_W = 640;
const VB_H = 400;
const HUB = { x: 320, y: 196 };
const RX = 236;
const RY = 132;

function round(value: number): number {
  return Math.round(value * 10) / 10;
}

function point(index: number, count: number): { x: number; y: number } {
  const angle = count === 1 ? Math.PI : -Math.PI / 2 + (index * 2 * Math.PI) / count;
  return {
    x: round(HUB.x + Math.cos(angle) * RX),
    y: round(HUB.y + Math.sin(angle) * RY),
  };
}

export function ConnectDiagram({ items }: { items: readonly SelectedSystem[] }) {
  const titleId = useId();
  const shown = items.slice(0, 8);
  const extra = items.length - shown.length;
  const ghosts = shown.length === 0;
  const nodes = ghosts ? anySystems : shown;
  const positions = nodes.map((_, index) => point(index, nodes.length));
  const dots = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const active = items.slice(0, 8);
    if (active.length === 0) {
      return;
    }
    const spots = active.map((_, index) => point(index, active.length));
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];

    function start() {
      for (const animation of animations) {
        animation.cancel();
      }
      animations = [];
      if (media.matches) {
        return;
      }
      active.forEach((_, index) => {
        const dot = dots.current[index];
        const pos = spots[index];
        if (!dot || !pos) {
          return;
        }
        animations.push(
          dot.animate(
            [
              { cx: pos.x, cy: pos.y, opacity: 0 },
              { cx: pos.x, cy: pos.y, opacity: 1, offset: 0.08 },
              { cx: HUB.x, cy: HUB.y, opacity: 1, offset: 0.82 },
              { cx: HUB.x, cy: HUB.y, opacity: 0 },
            ],
            { duration: 2600, delay: index * 180, iterations: Infinity, easing: "linear" },
          ),
        );
      });
    }

    start();
    media.addEventListener("change", start);
    return () => {
      media.removeEventListener("change", start);
      for (const animation of animations) {
        animation.cancel();
      }
    };
  }, [items]);

  const caption = ghosts
    ? "Nothing selected yet. The faint nodes are kinds of systems, not products. Choose one and it joins the hub."
    : `Selected: ${items.map((item) => item.name).join(", ")}. Each one connects to the hub.`;

  return (
    <figure className="min-w-0">
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-labelledby={titleId} className="h-auto w-full">
        <title id={titleId}>{ghosts ? "A hub waiting for the systems you run" : "Selected systems connected to one hub"}</title>
        {nodes.map((node, index) => {
          const pos = positions[index];
          if (!pos) {
            return null;
          }
          return (
            <line
              key={node.id}
              className={ghosts ? undefined : "flow-line"}
              x1={pos.x}
              y1={pos.y}
              x2={HUB.x}
              y2={HUB.y}
              stroke={ghosts ? "#5e5a55" : "#D9893B"}
              strokeWidth="1.25"
            />
          );
        })}
        <circle className="hub-ring" cx={HUB.x} cy={HUB.y} r="46" fill="none" stroke="#D9893B" strokeWidth="1.25" />
        <circle cx={HUB.x} cy={HUB.y} r="38" fill="#14110F" stroke="#D9893B" strokeWidth="1.5" />
        <text x={HUB.x} y={HUB.y - 2} textAnchor="middle" fill="#F4F1EC" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
          Hub
        </text>
        <text x={HUB.x} y={HUB.y + 14} textAnchor="middle" fill="#F4F1EC" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
          your data
        </text>
        {nodes.map((node, index) => {
          const pos = positions[index];
          if (!pos) {
            return null;
          }
          return (
            <g key={node.id} opacity={ghosts ? 0.55 : 1}>
              <rect x={pos.x - 28} y={pos.y - 18} width="56" height="36" fill={ghosts ? "none" : "#F4F1EC"} stroke={ghosts ? "#8a847c" : "#D9893B"} strokeWidth="1.25" />
              <text x={pos.x} y={pos.y + 5} textAnchor="middle" fill={ghosts ? "#c8c2b8" : "#14110F"} fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
                {node.mark}
              </text>
            </g>
          );
        })}
        {!ghosts
          ? shown.map((node, index) => {
              const pos = positions[index];
              if (!pos) {
                return null;
              }
              return (
                <circle
                  key={`dot-${node.id}`}
                  ref={(element) => {
                    dots.current[index] = element;
                  }}
                  cx={pos.x}
                  cy={pos.y}
                  r="4"
                  fill="#D9893B"
                  className="motion-reduce:opacity-100"
                >
                  <title>{`${node.name} to the hub`}</title>
                </circle>
              );
            })
          : null}
        {extra > 0 ? (
          <text x={HUB.x} y={VB_H - 16} textAnchor="middle" fill="#F4F1EC" fontSize="12" fontFamily="ui-sans-serif, system-ui, sans-serif">
            +{extra} more in the list
          </text>
        ) : null}
      </svg>
      <figcaption className="mt-3 text-sm leading-relaxed text-bone/75">{caption}</figcaption>
    </figure>
  );
}
