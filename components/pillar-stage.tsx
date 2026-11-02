"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

type PillarItem = {
  id: string;
  code: string;
  label: string;
};

export function PillarStage({
  items,
  children,
}: {
  items: readonly PillarItem[];
  children: ReactNode;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) {
      return;
    }
    const nodes = [...root.querySelectorAll<HTMLElement>("[data-pillar]")];
    if (!nodes.length) {
      return;
    }

    const observer = new IntersectionObserver(
      () => {
        let best: HTMLElement | null = null;
        let bestDistance = Number.POSITIVE_INFINITY;
        for (const node of nodes) {
          const top = node.getBoundingClientRect().top;
          if (top > window.innerHeight * 0.72) {
            continue;
          }
          const distance = Math.abs(top - 128);
          if (distance < bestDistance) {
            best = node;
            bestDistance = distance;
          }
        }
        const id = best?.dataset.pillar;
        if (id) {
          setActive((current) => (current === id ? current : id));
        }
      },
      { threshold: [0, 0.2, 0.45, 0.7, 1] },
    );

    for (const node of nodes) {
      observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  function jump(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    event.preventDefault();
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
      <nav aria-label="Pillars" className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-24">
          <p className="meta">Pillars</p>
          <ul className="mt-6 border-t border-line">
            {items.map((item) => {
              const current = item.id === active;
              return (
                <li key={item.id} className="border-b border-line">
                  <a
                    href={`#${item.id}`}
                    aria-current={current ? "true" : undefined}
                    onClick={(event) => jump(event, item.id)}
                    className="flex min-h-14 items-baseline gap-4 py-3"
                  >
                    <span className={`meta ${current ? "text-accent" : ""}`}>{item.code}</span>
                    <span className={`text-2xl tracking-[-0.04em] ${current ? "text-text" : "text-muted"}`}>
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
      <div ref={panelRef} className="lg:col-span-8">
        {children}
      </div>
    </div>
  );
}
