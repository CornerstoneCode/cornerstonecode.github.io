"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MarketShot } from "@/components/market-shot";
import { marketCapabilities, type MarketCapabilityId } from "@/lib/market-capabilities";

export function MarketHero() {
  const [selectedId, setSelectedId] = useState<MarketCapabilityId | null>(null);
  const figureRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const captionId = useId();
  const selected = marketCapabilities.find((item) => item.id === selectedId) ?? null;

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedId(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const box = selected?.highlights.find((item) => item.left > 50) ?? selected?.highlights[0];
    if (!box || box.left < 50) {
      scroller.scrollTo({ left: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    const center = ((box.left + box.width / 2) / 100) * scroller.scrollWidth;
    scroller.scrollTo({
      left: Math.max(0, center - scroller.clientWidth / 2),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [selected]);

  function selectCapability(id: MarketCapabilityId) {
    setSelectedId((current) => (current === id ? null : id));
    const figure = figureRef.current;
    if (!figure) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = figure.getBoundingClientRect().top;
    if (top < 72 || top > window.innerHeight * 0.45) {
      figure.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }

  return (
    <div>
      <figure ref={figureRef} className="scroll-mt-24">
        <div ref={scrollerRef} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:overflow-visible sm:px-0">
          <div className="relative w-[42rem] sm:w-full [&_img]:block [&_picture]:block">
            <MarketShot
              id="hero"
              priority
              sizes="(min-width: 1280px) 1216px, (min-width: 640px) 100vw, 42rem"
            />
            {selected?.highlights.map((box, index) => (
              <span
                key={`${selected.id}-${index}`}
                aria-hidden="true"
                className="pointer-events-none absolute rounded-[3px] border border-amber shadow-[0_0_0_1px_rgb(224_150_72_/_0.35)]"
                style={{
                  left: `${box.left}%`,
                  top: `${box.top}%`,
                  width: `${box.width}%`,
                  height: `${box.height}%`,
                  background: "rgb(224 150 72 / 0.10)",
                }}
              />
            ))}
          </div>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ash sm:hidden">Scroll the screen sideways to read it.</p>
        <figcaption id={captionId} className="mt-3 min-h-32 max-w-3xl text-sm leading-relaxed text-mist" aria-live="polite">
          {selected
            ? `United States map with Copilot open. The conversation and figures are example data. ${selected.caption} ${selected.detail}`
            : "United States map with Copilot open. The conversation and figures are example data. Select a capability to mark the matching region on the screen, or to read how it works."}
        </figcaption>
      </figure>

      <div className="mt-3 min-h-11">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          disabled={!selected}
          tabIndex={selected ? 0 : -1}
          aria-hidden={!selected}
          className={`inline-flex min-h-11 items-center text-sm font-semibold text-bone underline decoration-ash underline-offset-4 hover:text-amber hover:decoration-amber ${
            selected ? "" : "invisible"
          }`}
        >
          Clear highlight
        </button>
      </div>

      <div className="mt-10">
        <p className="kicker">Capabilities shown in Construction Market Intelligence</p>
        <ul className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {marketCapabilities.map((item) => {
            const pressed = selectedId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={pressed}
                  aria-describedby={captionId}
                  onClick={() => selectCapability(item.id)}
                  className={`flex min-h-11 w-full items-start gap-3 rounded-sm px-1 py-3 text-left transition-colors duration-[180ms] ${
                    pressed ? "bg-raised" : "hover:bg-raised/70"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-1.5 w-1.5 shrink-0 rotate-45 ${pressed ? "bg-amber" : "bg-amber/80"}`}
                  />
                  <span>
                    <span className={`block text-base font-semibold ${pressed ? "text-amber" : "text-bone"}`}>
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-mist">{item.summary}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
