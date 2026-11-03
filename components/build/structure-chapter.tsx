"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
const chapters = [
  { n: "02", line: "Any platform.", detail: "Web" },
  { n: "03", line: "Any device.", detail: "Mobile" },
  { n: "04", line: "The systems around it.", detail: "APIs" },
  { n: "05", line: "Any complexity.", detail: "The whole" },
] as const;

export function StructureChapter() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const node = section.current;
    if (!node || reduce.matches) return;
    const measure = () => {
      const total = node.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-node.getBoundingClientRect().top, 0), Math.max(total, 0));
      setProgress(total > 0 ? passed / total : 0);
    };
    measure();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const step = Math.min(chapters.length - 1, Math.floor(progress * chapters.length));
  const current = chapters[step] ?? chapters[0];

  return (
    <section id="structure" ref={section} className="relative bg-ink text-bone lg:h-[340vh]" aria-labelledby="structure-heading">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-svh lg:items-center">
        <div className="grid items-center gap-8 py-16 lg:h-svh lg:grid-cols-[minmax(16rem,28vw)_60vw] lg:py-0">
          <div className="px-5 sm:px-8">
            <p className="hidden font-mono text-[12px] tracking-[0.1em] text-amber uppercase lg:block">{current.n} / Build</p>
            <h2 id="structure-heading" className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.94] font-medium tracking-[-0.04em]">
              The structure.
            </h2>
            <p className="mt-4 hidden text-xl tracking-[-0.03em] text-bone lg:block">{current.line}</p>
            <ol className="mt-8 hidden gap-3 lg:grid">
              {chapters.map((chapter, index) => (
                <li key={chapter.n} className={`flex items-baseline gap-4 border-t border-bone/15 pt-3 text-sm ${index === step ? "text-bone" : "text-bone/65"}`}>
                  <span className="font-mono text-[11px] tracking-[0.1em]">{chapter.n}</span>
                  {chapter.line}
                </li>
              ))}
            </ol>
          </div>
          <div className="hidden h-[78vh] pr-8 lg:block" aria-hidden="true">
            <Stage step={step} />
          </div>
          <div className="grid gap-8 px-5 sm:px-8 lg:hidden">
            {chapters.map((chapter) => (
              <article key={chapter.n}>
                <p className="font-mono text-[12px] tracking-[0.1em] text-amber uppercase">{chapter.n}</p>
                <p className="mt-2 text-2xl tracking-[-0.04em]">{chapter.line}</p>
                <div className="mt-4">{panelFor(chapter.detail)}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stage({ step }: { step: number }) {
  const webWide = step === 0;
  return (
    <div className="relative grid h-full grid-cols-[1.4fr_0.78fr] grid-rows-[1.05fr_0.78fr_0.82fr] gap-3">
      <div className={webWide ? "col-span-2 row-span-3 min-h-0" : "col-span-1 row-span-2 min-h-0"}>
        <WebPanel />
      </div>
      {step >= 1 ? (
        <div className="min-h-0">
          <MobilePanel />
        </div>
      ) : null}
      {step >= 2 ? (
        <div className="min-h-0">
          <ApiPanel />
        </div>
      ) : null}
      {step >= 3 ? (
        <div className="col-span-2 min-h-0">
          <AiPanel />
        </div>
      ) : null}
      {step >= 3 ? <Connectors /> : null}
    </div>
  );
}

function Connectors() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#d9893b" strokeWidth="0.35">
        <path d="M58 28 H 66" />
        <path d="M78 42 V 50" />
        <path d="M40 68 V 76" />
      </g>
    </svg>
  );
}

function panelFor(detail: string) {
  if (detail === "Web") return <WebPanel />;
  if (detail === "Mobile") return <MobilePanel />;
  if (detail === "APIs") return <ApiPanel />;
  return (
    <div className="grid gap-3">
      <AiPanel />
      <WebPanel />
    </div>
  );
}

function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`h-full overflow-hidden border border-amber/50 bg-[#100e0c] text-bone shadow-[0_24px_50px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`}>
      {children}
    </div>
  );
}

function WebPanel() {
  return (
    <Shell className="p-5">
      <p className="font-mono text-[11px] tracking-[0.14em] text-bone/60 uppercase">Web · North yard</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          ["14", "Open"],
          ["6", "On site"],
          ["3", "Waiting"],
        ].map(([value, label]) => (
          <div key={label} className="border border-bone/10 px-2 py-1.5">
            <p className="text-2xl tabular-nums">{value}</p>
            <p className="text-xs text-bone/60">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 space-y-1 text-sm">
        {[
          ["Harbor dock", "On site"],
          ["HVAC swap", "Scheduled"],
          ["Panel check", "Waiting"],
          ["Roof leak", "On site"],
          ["Valve swap", "Scheduled"],
        ].map(([name, status]) => (
          <div key={name} className="flex items-center justify-between border-t border-bone/10 py-1.5">
            <span>{name}</span>
            <span className={status === "On site" ? "bg-amber px-1.5 py-0.5 text-[10px] text-ink" : "text-[10px] text-bone/60"}>{status}</span>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function MobilePanel() {
  return (
    <Shell className="rounded-[1.4rem] p-3">
      <p className="font-mono text-[10px] tracking-[0.14em] text-bone/50 uppercase">Harbor dock</p>
      <p className="mt-1 text-sm">Field check</p>
      <div className="mt-2 h-1 bg-bone/10">
        <div className="h-full w-1/2 bg-amber" />
      </div>
      <ul className="mt-3 space-y-2 text-xs">
        {["Arrive", "Photos", "Parts", "Sign-off"].map((item, index) => (
          <li key={item} className="flex items-center gap-2">
            <span className={`h-3 w-3 border ${index < 2 ? "border-amber bg-amber" : "border-bone/30"}`} />
            {item}
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function ApiPanel() {
  return (
    <Shell className="p-4 font-mono text-[11px] leading-relaxed text-bone/80">
      <p className="text-[10px] tracking-[0.14em] text-amber uppercase">Events</p>
      <p className="mt-3">14:02 job.opened pier-4</p>
      <p>14:06 crew.assigned north</p>
      <p>14:11 photo.stored</p>
      <p className="text-bone/70">200 ok</p>
    </Shell>
  );
}

function AiPanel() {
  return (
    <Shell className="p-4">
      <p className="font-mono text-[10px] tracking-[0.14em] text-bone/50 uppercase">From your jobs</p>
      <p className="mt-3 text-sm leading-relaxed">Three crews are free after 14:00. Harbor dock still needs a sign-off.</p>
      <div className="mt-4 flex items-center justify-between border-t border-bone/10 pt-3">
        <span className="text-[11px] text-bone/55">A person approves</span>
        <span className="bg-amber px-2 py-1 text-[10px] font-semibold text-ink">Approve</span>
      </div>
    </Shell>
  );
}
