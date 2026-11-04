import type { ReactNode } from "react";

const label = "font-mono text-[10px] tracking-[0.14em] uppercase text-bone/55";

function Frame({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#14110f] p-4 text-bone">
      <p className={label}>{title}</p>
      <div className="mt-3 min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function MapScreen() {
  return (
    <Frame title="Dispatch map">
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <rect width="640" height="360" fill="#1a1714" />
        <path d="M40 280 C 140 260, 180 180, 260 190 S 400 250, 520 140" fill="none" stroke="#d9893b" strokeWidth="3" />
        {[
          [80, 260],
          [220, 188],
          [360, 220],
          [520, 140],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="8" fill="#d9893b" />
            <circle cx={x} cy={y} r="16" fill="none" stroke="#d9893b" strokeOpacity="0.5" />
          </g>
        ))}
        <text x="40" y="40" fill="#f4f1ec" fontSize="18" fontFamily="ui-sans-serif, system-ui">
          4 crews moving
        </text>
      </svg>
    </Frame>
  );
}

export function ScheduleScreen() {
  const rows = ["N-14", "N-06", "N-03", "N-09"];
  return (
    <Frame title="Day schedule">
      <div className="grid h-full grid-rows-4 gap-2">
        {rows.map((crew, row) => (
          <div key={crew} className="grid grid-cols-[48px_1fr] items-center gap-3">
            <span className={label}>{crew}</span>
            <div className="relative h-7 bg-bone/10">
              <span className="absolute top-0 h-full bg-amber/85" style={{ left: `${12 + row * 8}%`, width: `${28 + (row % 3) * 8}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ModelScreen() {
  return (
    <Frame title="Model">
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <rect width="640" height="360" fill="#14110f" />
        <g fill="none" stroke="#e7c49a" strokeWidth="1.4">
          <path d="M180 250 L320 180 L460 250 L320 320 Z" />
          <path d="M180 250 L180 150 L320 80 L320 180" />
          <path d="M320 80 L460 150 L460 250 L320 180" />
          <path d="M180 150 L320 80" />
          <path d="M230 210 L230 140 L320 95" />
          <path d="M370 200 L410 180 L410 230" />
        </g>
        <text x="40" y="40" fill="#e7c49a" fontSize="14" fontFamily="ui-monospace, monospace">
          LEVEL 02 · 1:100
        </text>
      </svg>
    </Frame>
  );
}

export function InventoryScreen() {
  const bins = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3"];
  const qty = [12, 4, 0, 28, 7, 15, 2, 9, 1];
  return (
    <Frame title="Parts bins">
      <div className="grid h-full grid-cols-3 gap-2">
        {bins.map((bin, index) => (
          <div key={bin} className={`flex flex-col justify-between border p-3 ${qty[index] === 0 ? "border-amber" : "border-bone/15"}`}>
            <span className={label}>{bin}</span>
            <span className="text-[28px] tracking-[-0.04em] tabular-nums">{qty[index]}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function KioskScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#100e0c] text-bone">
      <p className={label}>Gate kiosk</p>
      <p className="mt-4 text-[42px] leading-none tracking-[-0.045em]">Scan a badge</p>
      <div className="mt-8 h-16 w-48 border border-amber" />
      <p className="mt-6 text-[13px] text-bone/60">Yard entry · no account</p>
    </div>
  );
}

export function WatchScreen() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0e0c0b]">
      <div className="flex h-[86%] w-[86%] flex-col items-center justify-center rounded-full border border-bone/20 text-bone">
        <p className="text-[12px] text-bone/50">14:02</p>
        <p className="mt-2 text-[22px] tracking-[-0.04em]">Pier 4</p>
        <p className="mt-1 text-[11px] text-amber">On site</p>
      </div>
    </div>
  );
}

export function FlowScreen() {
  const nodes = [
    { name: "Job opened", x: 40 },
    { name: "Crew set", x: 220 },
    { name: "Over $5k", x: 400 },
    { name: "Person", x: 560 },
  ];
  return (
    <Frame title="Approval flow">
      <svg viewBox="0 0 720 300" className="h-full w-full">
        <path d="M120 150 H220 M340 150 H400 M520 150 H560" stroke="#d9893b" strokeWidth="1.5" fill="none" />
        {nodes.map((node) => (
          <g key={node.name}>
            <rect x={node.x} y="110" width="120" height="80" fill="#1c1916" stroke="#d9893b" />
            <text x={node.x + 12} y="156" fill="#f4f1ec" fontSize="14" fontFamily="ui-sans-serif, system-ui">
              {node.name}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}

export function AnalyticsScreen() {
  const bars = [40, 62, 48, 80, 55, 90, 70];
  return (
    <Frame title="This week">
      <div className="flex h-full items-end gap-3">
        {bars.map((height, index) => (
          <div key={index} className="flex flex-1 flex-col justify-end gap-2">
            <div className="bg-amber/80" style={{ height: `${height}%` }} />
            <span className={`${label} text-center`}>{index + 1}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function InspectScreen() {
  const rows = ["Arrive", "Photos", "Torque", "Sign-off"];
  return (
    <Frame title="Inspection">
      <div className="mx-auto flex h-full max-w-[220px] flex-col border border-bone/15 p-3">
        <p className="text-[16px] tracking-[-0.03em]">Panel 2</p>
        <ul className="mt-3">
          {rows.map((row, index) => (
            <li key={row} className="flex items-center justify-between border-t border-bone/10 py-2 text-[13px]">
              {row}
              <span className={`h-3.5 w-3.5 border ${index < 2 ? "border-amber bg-amber" : "border-bone/30"}`} />
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

export function ApproveScreen() {
  const rows = [
    ["Replacement pump", "$4,800", "Ready"],
    ["Night crane", "$6,400", "Needs a person"],
    ["Filter set", "$860", "Ready"],
  ];
  return (
    <Frame title="Approvals">
      <div className="flex h-full flex-col">
        {rows.map(([item, amount, state]) => (
          <div key={item} className="grid flex-1 grid-cols-[1fr_100px_140px] items-center border-t border-bone/10 text-[15px]">
            <span>{item}</span>
            <span className="tabular-nums">{amount}</span>
            <span className={state === "Needs a person" ? "text-amber" : "text-bone/55"}>{state}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function CrewScreen() {
  const rows = [
    ["N-14", "On site", "Pier 4"],
    ["N-06", "Scheduled", "Unit B"],
    ["N-03", "Waiting", "Panel 2"],
    ["N-09", "Scheduled", "Valve yard"],
  ];
  return (
    <Frame title="Crews">
      <div>
        {rows.map(([crew, state, place]) => (
          <div key={crew} className="grid grid-cols-3 border-t border-bone/10 py-3 text-[15px]">
            <span className="font-mono">{crew}</span>
            <span className={state === "On site" ? "text-amber" : "text-bone/70"}>{state}</span>
            <span className="text-bone/80">{place}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function PickScreen() {
  const rows = [
    ["Filter 20x25", "Bin A2", "4"],
    ["LED head", "Bin C1", "2"],
    ["Valve 2 in", "Bin B3", "1"],
  ];
  return (
    <Frame title="Pick list">
      <div>
        {rows.map(([part, bin, qty]) => (
          <div key={part} className="grid grid-cols-[1fr_80px_40px] border-t border-bone/10 py-3 text-[15px]">
            <span>{part}</span>
            <span className="text-bone/60">{bin}</span>
            <span className="text-right tabular-nums">{qty}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export const wallScreens = [
  { id: "map", title: "Dispatch map", w: 800, h: 500, node: <MapScreen /> },
  { id: "schedule", title: "Day schedule", w: 800, h: 500, node: <ScheduleScreen /> },
  { id: "model", title: "Model", w: 800, h: 500, node: <ModelScreen /> },
  { id: "inventory", title: "Parts bins", w: 720, h: 520, node: <InventoryScreen /> },
  { id: "kiosk", title: "Gate kiosk", w: 720, h: 520, node: <KioskScreen /> },
  { id: "watch", title: "Watch", w: 360, h: 360, node: <WatchScreen /> },
  { id: "flow", title: "Approval flow", w: 860, h: 420, node: <FlowScreen /> },
  { id: "analytics", title: "This week", w: 720, h: 460, node: <AnalyticsScreen /> },
  { id: "inspect", title: "Inspection", w: 420, h: 640, node: <InspectScreen /> },
  { id: "approve", title: "Approvals", w: 760, h: 420, node: <ApproveScreen /> },
  { id: "crew", title: "Crews", w: 640, h: 460, node: <CrewScreen /> },
  { id: "pick", title: "Pick list", w: 640, h: 420, node: <PickScreen /> },
] as const;
