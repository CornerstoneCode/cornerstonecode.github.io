"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import type { ServiceSlug } from "@/lib/services";

export type AudienceTab = {
  id: ServiceSlug;
  label: string;
  line: string;
  detail: string;
};

export function HeroSystem({
  map,
  audiences,
  children,
}: {
  map: ReactNode;
  audiences: readonly AudienceTab[];
  children: ReactNode;
}) {
  const [active, setActive] = useState<ServiceSlug>(audiences[0]?.id ?? "build");
  const baseId = useId();
  const current = audiences.find((item) => item.id === active) ?? audiences[0];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = audiences.findIndex((item) => item.id === active);
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = (index + 1) % audiences.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = (index - 1 + audiences.length) % audiences.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = audiences.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const id = audiences[next]?.id;
    if (!id) {
      return;
    }
    setActive(id);
    document.getElementById(`${baseId}-${id}`)?.focus();
  }

  return (
    <div data-active={active}>
      <div className="grid grid-cols-12 items-center gap-y-12">
        <div className="col-span-12 lg:col-span-7">{children}</div>
        <div className="col-span-12 lg:col-span-5">{map}</div>
      </div>

      <div className="mt-16 border-t border-line pt-8 lg:mt-20">
        <div
          role="tablist"
          aria-label="Audiences"
          className="flex flex-wrap gap-x-6 gap-y-2"
          onKeyDown={onKeyDown}
        >
          {audiences.map((item) => {
            const selected = item.id === active;
            return (
              <button
                key={item.id}
                id={`${baseId}-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                className={`meta min-h-11 border-b px-0 ${selected ? "border-accent text-text" : "border-transparent"}`}
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {current ? (
          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-${current.id}`}
            className="mt-8"
          >
            <p className="display max-w-[14ch]">{current.line}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{current.detail}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
