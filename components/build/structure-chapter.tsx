"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Container } from "@/components/container";

const chapters = [
  { n: "02", line: "Any platform.", detail: "Web" },
  { n: "03", line: "Any device.", detail: "Mobile" },
  { n: "04", line: "The systems around it.", detail: "APIs" },
  { n: "05", line: "Any complexity.", detail: "The whole" },
] as const;

function subscribeReduced(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function StructureChapter() {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);

  useEffect(() => {
    const node = section.current;
    if (!node || reduced) return;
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
  }, [reduced]);

  const step = reduced ? chapters.length - 1 : Math.min(chapters.length - 1, Math.floor(progress * chapters.length));
  const current = chapters[step] ?? chapters[0];

  return (
    <section id="structure" ref={section} className="relative bg-ink text-bone lg:h-[340vh]" aria-labelledby="structure-heading">
      <div className="lg:sticky lg:top-[4.5rem] lg:flex lg:h-[calc(100svh-4.5rem)] lg:items-center">
        <Container className="grid items-center gap-10 py-16 lg:h-full lg:grid-cols-12 lg:py-6">
          <div className="lg:col-span-4">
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
          <div className="hidden h-full lg:col-span-8 lg:flex lg:items-center" aria-hidden="true">
            <div className="w-full">
              <Stage step={step} />
            </div>
          </div>
          <div className="grid gap-8 lg:hidden">
            {chapters.map((chapter) => (
              <article key={chapter.n}>
                <p className="font-mono text-[12px] tracking-[0.1em] text-amber uppercase">{chapter.n}</p>
                <p className="mt-2 text-2xl tracking-[-0.04em]">{chapter.line}</p>
                <div className="mt-4">{panelFor(chapter.detail)}</div>
              </article>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

function Stage({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="flex h-full items-center">
        <div className="w-full">
          <WebPanel />
        </div>
      </div>
    );
  }

  return (
    <div
      className="grid w-full content-center items-stretch"
      style={{
        gridTemplateColumns: "minmax(0,1fr) 18px minmax(148px,190px)",
        gridTemplateRows: "auto 14px auto 16px auto",
      }}
    >
      <div className="col-start-1 row-span-3 row-start-1 min-h-0">
        <WebPanel />
      </div>
      <div className="col-start-3 row-start-1 flex items-start justify-center">
        <MobilePanel />
      </div>
      {step >= 2 ? (
        <div className="col-start-3 row-start-3">
          <ApiPanel />
        </div>
      ) : null}
      {step >= 3 ? (
        <div className="col-span-3 col-start-1 row-start-5 min-h-0">
          <AiPanel />
        </div>
      ) : null}
      {step >= 3 ? (
        <>
          <div className="col-start-2 row-span-3 row-start-1 flex justify-center">
            <span className="w-px bg-amber/80" />
          </div>
          <div className="col-span-3 col-start-1 row-start-4 flex items-center">
            <span className="h-px w-full bg-amber/80" />
          </div>
        </>
      ) : null}
    </div>
  );
}

function panelFor(detail: string) {
  if (detail === "Web") return <WebPanel />;
  if (detail === "Mobile") {
    return (
      <div className="flex justify-center">
        <MobilePanel />
      </div>
    );
  }
  if (detail === "APIs") return <ApiPanel />;
  return (
    <div className="grid gap-3">
      <AiPanel />
    </div>
  );
}

function Shell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`h-full overflow-hidden border border-amber/40 bg-[#100e0c] text-bone shadow-[0_24px_50px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] ${className}`}>
      {children}
    </div>
  );
}

const jobs = [
  ["Harbor dock", "On site"],
  ["HVAC swap", "Scheduled"],
  ["Panel check", "Waiting"],
  ["Roof leak", "On site"],
  ["Valve swap", "Scheduled"],
  ["Pier 4 lamp", "Waiting"],
] as const;

function WebPanel() {
  return (
    <Shell className="flex h-full flex-col p-4">
      <p className="font-mono text-[11px] tracking-[0.14em] text-bone/60 uppercase">Web · North yard</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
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
      <div className="mt-3 space-y-0 text-sm">
        {jobs.map(([name, status]) => (
          <div key={name} className="flex items-center justify-between border-t border-bone/10 py-1.5">
            <span>{name}</span>
            <span className={status === "On site" ? "bg-amber px-1.5 py-0.5 text-[10px] text-ink" : "text-[10px] text-bone/75"}>{status}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid flex-1 grid-cols-[1.3fr_0.7fr] gap-3">
        <div className="flex min-h-16 flex-col border border-bone/10 p-2">
          <p className="font-mono text-[10px] tracking-[0.12em] text-bone/70 uppercase">Open jobs</p>
          <svg viewBox="0 0 240 72" className="mt-1 h-full w-full" aria-hidden="true">
            <path d="M0 52 C 28 50, 42 30, 70 32 S 118 54, 150 24 S 198 12, 240 18" fill="none" stroke="#d9893b" strokeWidth="1.5" />
            <path d="M0 52 C 28 50, 42 30, 70 32 S 118 54, 150 24 S 198 12, 240 18 V 72 H 0 Z" fill="#d9893b" opacity="0.16" />
          </svg>
        </div>
        <div className="border border-bone/10 p-2">
          <p className="font-mono text-[10px] tracking-[0.12em] text-bone/70 uppercase">Yard</p>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} className={`h-3 ${index === 6 ? "bg-amber" : "bg-bone/15"}`} />
            ))}
          </div>
          <p className="mt-2 text-[10px] text-bone/70">Pier 4 is the open job.</p>
        </div>
      </div>
    </Shell>
  );
}

function MobilePanel() {
  return (
    <div className="relative h-[min(318px,36vh)] w-auto aspect-[9/19.5]">
      <span className="absolute top-[18%] -left-[3px] h-7 w-[3px] rounded-l-sm bg-[#3a332c]" aria-hidden="true" />
      <span className="absolute top-[30%] -right-[3px] h-12 w-[3px] rounded-r-sm bg-[#3a332c]" aria-hidden="true" />
      <div className="flex h-full flex-col rounded-[1.65rem] border border-bone/35 bg-[#221c17] p-[6px] shadow-[0_22px_40px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.08)]">
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.3rem] bg-[#100e0c] px-3 pt-2 pb-2 text-bone">
          <div className="mx-auto h-[14px] w-12 rounded-full bg-black" />
          <div className="mt-2 flex items-center justify-between text-[9px] text-bone/70">
            <span className="font-mono">14:02</span>
            <span>Field</span>
          </div>
          <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-bone/70 uppercase">Harbor dock</p>
          <p className="text-sm">Field check</p>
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
          <div className="mt-auto border-t border-bone/10 pt-2 text-[10px] text-bone/70">2 of 4 done</div>
          <div className="flex justify-center pt-2">
            <span className="h-1 w-10 rounded-full bg-bone/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ApiPanel() {
  return (
    <Shell className="flex h-full flex-col p-3 font-mono text-[11px] leading-relaxed text-bone/80">
      <p className="text-[10px] tracking-[0.14em] text-amber uppercase">Events</p>
      <div className="mt-2 space-y-1">
        <p>14:02 job.opened pier-4</p>
        <p>14:06 crew.assigned north</p>
        <p>14:11 photo.stored</p>
        <p>14:18 note.drafted</p>
        <p>14:22 signoff.requested</p>
        <p className="text-bone/55">200 ok</p>
      </div>
      <div className="mt-3 border-t border-bone/10 pt-2">
        <p className="text-[10px] tracking-[0.12em] text-bone/65 uppercase">This hour</p>
        <div className="mt-2 flex h-8 items-end gap-1">
          {[40, 65, 35, 80, 55, 90].map((height, index) => (
            <span key={index} className="flex-1 bg-amber/70" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </Shell>
  );
}

function AiPanel() {
  return (
    <Shell className="p-4">
      <p className="font-mono text-[10px] tracking-[0.14em] text-bone/70 uppercase">From your jobs</p>
      <p className="mt-2 text-sm leading-relaxed text-bone/70">Which crews are free after 14:00?</p>
      <p className="mt-2 text-sm leading-relaxed">Three crews are free after 14:00. Harbor dock still needs a sign-off.</p>
      <div className="mt-3 flex flex-wrap gap-2 text-[10px] text-bone/70">
        <span className="border border-bone/15 px-2 py-1">Today’s jobs</span>
        <span className="border border-bone/15 px-2 py-1">North yard</span>
        <span className="border border-bone/15 px-2 py-1">Nothing sent yet</span>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-bone/10 pt-3">
        <span className="text-[11px] text-bone/75">A person approves</span>
        <span className="bg-amber px-2 py-1 text-[10px] font-semibold text-ink">Approve</span>
      </div>
    </Shell>
  );
}
