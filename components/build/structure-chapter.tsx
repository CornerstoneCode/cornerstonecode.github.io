"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/container";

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
        <Container className="grid items-center gap-10 py-20 lg:grid-cols-12 lg:py-0">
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
          <div className="relative hidden h-[560px] lg:col-span-8 lg:block" aria-hidden="true">
            <Stage step={step} />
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
  const finale = step === 3;
  return (
    <div className="absolute inset-0 [perspective:1200px]">
      <div
        className="absolute top-[12%] left-[8%] h-64 w-[26rem] transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        style={pose(0, step, finale, "-8%, -6%, 0px")}
      >
        <WebPanel />
      </div>
      <div
        className="absolute top-[14%] left-[28%] w-52 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        style={pose(1, step, finale, "22%, 16%, 0px")}
      >
        <MobilePanel />
      </div>
      <div
        className="absolute top-[10%] right-[6%] h-48 w-72 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        style={pose(2, step, finale, "10%, -18%, 0px")}
      >
        <ApiPanel />
      </div>
      <div
        className="absolute right-[8%] bottom-[12%] h-44 w-80 transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        style={pose(2, step, finale, "2%, 24%, 0px")}
      >
        <AiPanel />
      </div>
      <div className={`absolute bottom-[10%] left-[42%] transition-transform duration-700 ${finale ? "scale-100" : "scale-75"}`}>
        <span className="block h-8 w-16 border border-amber/70 bg-[#14110f] shadow-[0_0_24px_rgba(217,137,59,0.25)]" />
      </div>
    </div>
  );
}

function pose(index: number, step: number, finale: boolean, finaleAt: string) {
  if (finale) return { transform: `translate3d(${finaleAt}) scale(0.86)`, opacity: 1 };
  if (index === step) return { transform: "translate3d(0,0,40px) scale(1)", opacity: 1 };
  return { transform: "translate3d(0,12px,-80px) scale(0.96)", opacity: 0 };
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
    <Shell className="p-4">
      <p className="font-mono text-[10px] tracking-[0.14em] text-bone/50 uppercase">Web · North yard</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["14", "Open"],
          ["6", "On site"],
          ["3", "Waiting"],
        ].map(([value, label]) => (
          <div key={label} className="border border-bone/10 px-2 py-1.5">
            <p className="text-lg tabular-nums">{value}</p>
            <p className="text-[10px] text-bone/55">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1.5 text-xs">
        {[
          ["Harbor dock", "On site"],
          ["HVAC swap", "Scheduled"],
          ["Panel check", "Waiting"],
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
