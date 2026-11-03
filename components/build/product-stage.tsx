"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

const jobs = [
  ["Harbor dock", "Pier 4", "On site"],
  ["HVAC swap", "Oak Street", "Scheduled"],
  ["Panel check", "Mill Road", "Waiting"],
  ["Roof leak", "18 Pine", "On site"],
] as const;

export function ProductStage({ compact = false }: { compact?: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduce || compact) return;
    const bounds = stage.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setShift({ x, y });
  };

  if (compact) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-8">
        <DeviceShell kind="tablet">
          <DayBoard />
        </DeviceShell>
        <DeviceShell kind="phone">
          <FieldCheck />
        </DeviceShell>
      </div>
    );
  }

  const drift = (depth: number) =>
    reduce ? undefined : { transform: `translate3d(${shift.x * depth}px, ${shift.y * depth}px, 0)` };

  return (
    <div
      ref={stage}
      className="relative h-[640px] [perspective:1400px]"
      onPointerMove={onMove}
      onPointerLeave={() => setShift({ x: 0, y: 0 })}
    >
      <Atmosphere />
      <DataLines />
      <div className="absolute top-[16%] left-[2%] w-[42%]" style={drift(6)}>
        <div className="origin-center [transform:rotateY(18deg)_rotateX(8deg)_rotateZ(-6deg)]">
          <DeviceShell kind="tablet">
            <DayBoard />
          </DeviceShell>
        </div>
      </div>
      <div className="absolute top-[7%] left-[16%] z-10 w-[68%]" style={drift(10)}>
        <div className="origin-center [transform:rotateY(-12deg)_rotateX(7deg)]">
          <DeviceShell kind="monitor">
            <DispatchApp />
          </DeviceShell>
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto mt-1 h-10 w-[46%] bg-gradient-to-b from-bone/15 to-transparent opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />
        </div>
      </div>
      <div className="absolute right-[0%] bottom-[2%] z-20 w-[23%]" style={drift(16)}>
        <div className="origin-bottom [transform:rotateY(-16deg)_rotateX(4deg)_rotateZ(4deg)]">
          <DeviceShell kind="phone">
            <FieldCheck />
          </DeviceShell>
        </div>
      </div>
      <GlassCard className="top-[4%] left-[6%]" label="Web" style={drift(22)} />
      <GlassCard className="top-[8%] right-[0%]" label="Desktop" style={drift(26)} />
      <GlassCard className="bottom-[18%] left-[0%]" label="iOS & Android" style={drift(20)} />
      <GlassCard className="top-[40%] right-[0%]" label="APIs & AI" style={drift(24)} />
      <StageMotion />
    </div>
  );
}

function Atmosphere() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-40" viewBox="0 0 640 640" aria-hidden="true">
      <defs>
        <radialGradient id="field-fade" cx="60%" cy="45%" r="55%">
          <stop offset="0" stopColor="#d9893b" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d9893b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="field-mask" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="white" stopOpacity="0" />
          <stop offset="0.18" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id="field-left">
          <rect width="640" height="640" fill="url(#field-mask)" />
        </mask>
      </defs>
      <g mask="url(#field-left)" fill="none" stroke="#d9893b" strokeWidth="1.1" strokeLinecap="round">
        <path d="M40 180C160 80 280 240 420 120" opacity="0.7" />
        <path d="M80 420C200 300 340 480 560 340" opacity="0.45" />
        <path d="M120 90C220 200 300 40 520 160" opacity="0.35" />
        <circle cx="430" cy="250" r="90" stroke="url(#field-fade)" opacity="0.5" />
      </g>
    </svg>
  );
}

function DataLines() {
  return (
    <svg className="pointer-events-none absolute inset-0 z-[5] h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <g fill="none" stroke="#d9893b" strokeWidth="0.35" strokeDasharray="1.2 1.6" className="ops-dash" opacity="0.8">
        <path d="M18 12 C 28 18, 32 22, 42 28" />
        <path d="M86 16 C 74 22, 68 24, 62 30" />
        <path d="M16 78 C 24 70, 30 64, 38 58" />
        <path d="M90 46 C 82 42, 76 38, 68 34" />
      </g>
    </svg>
  );
}

function GlassCard({
  label,
  className,
  style,
}: {
  label: string;
  className: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`absolute z-30 ${className}`} style={style}>
      <p className="rounded-full border border-bone/25 bg-ink/55 px-3 py-1.5 text-[11px] font-medium tracking-wide text-bone shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-md">
        {label}
      </p>
    </div>
  );
}

function DeviceShell({ kind, children }: { kind: "monitor" | "tablet" | "phone"; children: ReactNode }) {
  const chrome =
    kind === "phone"
      ? "rounded-[1.6rem] p-1.5"
      : kind === "tablet"
        ? "rounded-[1.15rem] p-2"
        : "rounded-[1.05rem] p-2.5 pb-4";
  return (
    <div
      className={`bg-[#1a1613] shadow-[0_24px_60px_rgba(0,0,0,0.45),0_0_0_1px_rgba(217,137,59,0.45),inset_0_1px_0_rgba(255,255,255,0.16)] ${chrome}`}
    >
      <div className="overflow-hidden rounded-[0.7rem] bg-[#0c0a09]">{children}</div>
      {kind === "monitor" ? <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-bone/25" /> : null}
    </div>
  );
}

function DispatchApp() {
  return (
    <div className="grid h-[300px] grid-cols-[72px_1fr] text-bone">
      <aside className="border-r border-bone/10 px-2 py-3">
        <p className="px-1 text-[8px] tracking-[0.14em] text-amber uppercase">Desk</p>
        <ul className="mt-3 space-y-1.5 text-[9px] text-bone/70">
          {["Today", "Jobs", "Crews", "Map"].map((item, index) => (
            <li key={item} className={`rounded px-1.5 py-1 ${index === 1 ? "bg-amber/20 text-bone" : ""}`}>
              {item}
            </li>
          ))}
        </ul>
      </aside>
      <div className="px-3 py-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-medium">Tuesday · North yard</p>
          <p className="rounded-full border border-amber/50 px-1.5 py-0.5 text-[8px] text-amber">6 crews out</p>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            ["14", "Open jobs"],
            ["6", "On site"],
            ["3", "Waiting"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-md border border-bone/10 bg-bone/[0.03] px-1.5 py-1">
              <p className="text-[13px] font-medium tabular-nums">{value}</p>
              <p className="text-[8px] text-bone/60">{label}</p>
            </div>
          ))}
        </div>
        <WeekChart />
        <table className="mt-1.5 w-full text-left text-[8px]">
          <tbody>
            {jobs.map((row, index) => (
              <tr key={row[0]} className={`ops-row border-t border-bone/10 ${index === 0 ? "bg-amber/10" : ""}`} style={{ animationDelay: `${index * 0.18}s` }}>
                <td className="py-1 pr-2 text-bone">{row[0]}</td>
                <td className="py-1 text-bone/55">{row[1]}</td>
                <td className="py-1 text-right">
                  <span className={`rounded-full px-1.5 py-0.5 ${row[2] === "On site" ? "bg-amber text-ink" : "text-bone/70"}`}>{row[2]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function WeekChart() {
  return (
    <svg viewBox="0 0 240 52" className="mt-2 h-12 w-full" aria-hidden="true">
      <path d="M0 40 C 30 38, 40 22, 70 24 S 120 42, 150 18 S 200 8, 240 14 V 52 H 0 Z" fill="#d9893b" opacity="0.16" />
      <path
        d="M0 40 C 30 38, 40 22, 70 24 S 120 42, 150 18 S 200 8, 240 14"
        fill="none"
        stroke="#f4f1ec"
        strokeWidth="1.4"
        strokeLinecap="round"
        className="ops-draw"
        pathLength={1}
      />
    </svg>
  );
}

function DayBoard() {
  const slots = [
    ["07:30", "Harbor dock"],
    ["09:00", "HVAC swap"],
    ["11:30", "Panel check"],
    ["14:00", "Roof leak"],
  ];
  return (
    <div className="h-[210px] px-3 py-3 text-bone">
      <p className="text-[10px] font-medium">Day board</p>
      <ol className="mt-3 space-y-2">
        {slots.map(([time, name], index) => (
          <li key={time} className="grid grid-cols-[42px_1fr] items-center gap-2 text-[9px]">
            <span className="text-bone/50 tabular-nums">{time}</span>
            <span className={`rounded border border-bone/10 px-2 py-1 ${index === 0 ? "border-amber/50 bg-amber/15" : ""}`}>{name}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FieldCheck() {
  const items = [
    ["Arrive", true],
    ["Photos", true],
    ["Parts", false],
    ["Sign-off", false],
  ] as const;
  return (
    <div className="h-[250px] px-3 py-3 text-bone">
      <p className="text-[8px] tracking-[0.14em] text-bone/50 uppercase">Harbor dock</p>
      <p className="mt-1 text-[11px] font-medium">Field check</p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-bone/10">
        <div className="h-full w-1/2 rounded-full bg-amber" />
      </div>
      <ul className="mt-3 space-y-1.5 text-[9px]">
        {items.map(([label, done]) => (
          <li key={label} className="flex items-center gap-2">
            <span className={`grid h-3 w-3 place-items-center rounded-sm border ${done ? "border-amber bg-amber text-ink" : "border-bone/30"}`}>
              {done ? "✓" : ""}
            </span>
            <span className={done ? "text-bone/70" : ""}>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function StageMotion() {
  return (
    <style>{`
      .ops-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ops-draw 2.4s cubic-bezier(0.2,0.7,0.2,1) 0.4s forwards; }
      .ops-row { animation: ops-row 0.7s cubic-bezier(0.2,0.7,0.2,1) both; }
      .ops-dash { animation: ops-dash 14s linear infinite; }
      @keyframes ops-draw { to { stroke-dashoffset: 0; } }
      @keyframes ops-row { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
      @keyframes ops-dash { to { stroke-dashoffset: -24; } }
      @media (prefers-reduced-motion: reduce) {
        .ops-draw, .ops-row, .ops-dash { animation: none; stroke-dashoffset: 0; }
      }
    `}</style>
  );
}
