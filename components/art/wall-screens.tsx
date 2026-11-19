import type { ReactNode } from "react";

const label = "font-mono text-[11px] tracking-[0.14em] uppercase text-bone/80";

function Frame({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#1a1714] p-3 text-bone">
      <p className={label}>{title}</p>
      <div className="mt-2 min-h-0 flex-1">{children}</div>
    </div>
  );
}

export function MapScreen() {
  return (
    <Frame title="Dispatch map">
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <rect width="640" height="360" fill="#221e1b" />
        <g stroke="rgba(244,241,236,0.18)" strokeWidth="8">
          <path d="M0 80 H640 M0 180 H640 M0 270 H640 M120 0 V360 M280 0 V360 M460 0 V360" />
        </g>
        <g stroke="#d9893b" strokeWidth="4" fill="none">
          <path d="M40 300 H200 V120 H420 V220 H600" />
        </g>
        {[
          [90, 80],
          [200, 180],
          [360, 120],
          [460, 270],
          [560, 220],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7" fill="#f4f1ec" />
        ))}
        <text x="24" y="36" fill="#f4f1ec" fontSize="20" fontFamily="ui-sans-serif, system-ui">
          4 crews on the move
        </text>
      </svg>
    </Frame>
  );
}

export function ScheduleScreen() {
  const rows = ["N-14", "N-06", "N-03", "N-09", "N-02", "N-11"];
  return (
    <Frame title="Day schedule">
      <div className="flex h-full flex-col gap-1.5">
        <div className="grid grid-cols-[42px_1fr] text-[10px] text-bone/60">
          <span />
          <div className="grid grid-cols-8">
            {["07", "08", "09", "10", "11", "12", "13", "14"].map((hour) => (
              <span key={hour}>{hour}</span>
            ))}
          </div>
        </div>
        {rows.map((crew, row) => (
          <div key={crew} className="grid flex-1 grid-cols-[42px_1fr] items-center gap-2">
            <span className="font-mono text-[11px] text-bone">{crew}</span>
            <div className="relative h-full bg-bone/10">
              <span className="absolute inset-y-0 bg-amber" style={{ left: `${8 + row * 6}%`, width: `${22 + (row % 3) * 6}%` }} />
              <span className="absolute inset-y-0 left-[58%] w-px bg-bone/50" />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ModelScreen() {
  return (
    <Frame title="Model · level 02">
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <rect width="640" height="360" fill="#1a1714" />
        <path d="M160 250 L320 170 L480 250 L320 330 Z" fill="#3a342e" stroke="#e7c49a" />
        <path d="M160 250 L160 140 L320 60 L320 170" fill="#2a2622" stroke="#e7c49a" />
        <path d="M320 60 L480 140 L480 250 L320 170" fill="#4a433c" stroke="#f0c48a" />
        <path d="M220 210 L220 130 L300 90 L300 170" fill="#1c1916" stroke="#d9893b" />
        <path d="M340 190 L420 150 L420 210 L340 250" fill="rgba(217,137,59,0.35)" stroke="#d9893b" />
        <text x="28" y="36" fill="#f4f1ec" fontSize="16" fontFamily="ui-monospace, monospace">
          LEVEL 02 · 1:100
        </text>
      </svg>
    </Frame>
  );
}

export function InventoryScreen() {
  const rows = [
    ["Filter 20×25", "A2", "12", "OK"],
    ["LED head", "C1", "2", "Low"],
    ["Valve 2 in", "B3", "15", "OK"],
    ["Pump seal", "A1", "0", "Out"],
    ["Badge", "D4", "40", "OK"],
    ["Cable 10 m", "B1", "7", "OK"],
  ];
  return (
    <Frame title="Parts">
      <div className="text-[13px]">
        {rows.map(([part, bin, qty, state]) => (
          <div key={part} className="grid grid-cols-[1.4fr_50px_40px_48px] border-t border-bone/15 py-2">
            <span>{part}</span>
            <span className="text-bone/70">{bin}</span>
            <span className="tabular-nums">{qty}</span>
            <span className={state === "Out" ? "text-amber" : "text-bone/80"}>{state}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function KioskScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#14110f] pt-3 text-bone">
      <div className="flex w-[86%] flex-1 flex-col items-center justify-center border-[10px] border-[#3a342e] bg-[#100e0c]">
        <p className={label}>Gate</p>
        <p className="mt-3 text-center text-[40px] leading-none tracking-[-0.045em]">Scan a badge</p>
        <div className="mt-6 h-14 w-40 border-2 border-amber" />
      </div>
      <div className="h-8 w-16 bg-[#3a342e]" />
      <div className="h-3 w-28 bg-[#2a2622]" />
    </div>
  );
}

export function WatchScreen() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0e0c0b]">
      <div className="relative flex h-[92%] w-[92%] items-center justify-center rounded-full border-[10px] border-[#2c2926] bg-[#14110f] text-bone">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className="absolute h-2 w-px bg-bone/80"
            style={{ transform: `rotate(${index * 30}deg) translateY(-58px)` }}
          />
        ))}
        <span className="absolute h-10 w-px origin-bottom bg-bone" style={{ bottom: "50%", transform: "rotate(20deg)" }} />
        <span className="absolute h-7 w-px origin-bottom bg-amber" style={{ bottom: "50%", transform: "rotate(120deg)" }} />
        <div className="z-10 text-center">
          <p className="text-[11px] text-bone/70">14:02</p>
          <p className="text-[16px] tracking-[-0.03em]">Pier 4</p>
        </div>
      </div>
    </div>
  );
}

export function FlowScreen() {
  const nodes = ["Opened", "Crew", ">$5k", "Person", "Done"];
  return (
    <Frame title="Approval flow">
      <div className="flex h-full items-center gap-2">
        {nodes.map((node, index) => (
          <div key={node} className="flex flex-1 items-center gap-2">
            <div className={`flex h-16 flex-1 items-center justify-center border text-[13px] ${index === 3 ? "border-amber bg-amber/20" : "border-bone/20 bg-[#221e1b]"}`}>
              {node}
            </div>
            {index < nodes.length - 1 ? <span className="h-px w-3 bg-amber" /> : null}
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function AnalyticsScreen() {
  const bars = [46, 62, 50, 84, 58, 92, 74, 66];
  return (
    <Frame title="This week">
      <div className="flex h-full items-end gap-2 border-b border-l border-bone/20 pb-1 pl-1">
        {bars.map((height, index) => (
          <div key={index} className="flex h-full flex-1 flex-col justify-end">
            <div className="bg-amber" style={{ height: `${height}%` }} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function InspectScreen() {
  const rows = ["Arrive", "Photos", "Torque", "Cover", "Sign-off"];
  return (
    <Frame title="Inspection">
      <div className="mx-auto flex h-full w-[78%] flex-col border border-bone/20 bg-[#100e0c] p-3">
        <p className="text-[18px] tracking-[-0.03em]">Panel 2</p>
        {rows.map((row, index) => (
          <div key={row} className="flex items-center justify-between border-t border-bone/15 py-2 text-[14px]">
            {row}
            <span className={`h-3.5 w-3.5 border ${index < 3 ? "border-amber bg-amber" : "border-bone/40"}`} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ApproveScreen() {
  const rows = [
    ["Replacement pump", "$4,800", "Ready"],
    ["Night crane", "$6,400", "Needs a person"],
    ["Filter set", "$860", "Ready"],
    ["Lift rental", "$2,200", "Ready"],
  ];
  return (
    <Frame title="Approvals">
      <div className="flex h-full flex-col text-[14px]">
        {rows.map(([item, amount, state]) => (
          <div key={item} className="grid flex-1 grid-cols-[1fr_88px_130px] items-center border-t border-bone/15">
            <span>{item}</span>
            <span className="tabular-nums">{amount}</span>
            <span className={state === "Needs a person" ? "text-amber" : "text-bone/75"}>{state}</span>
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
    ["N-09", "On site", "Berth 2"],
    ["N-02", "Scheduled", "Shop"],
    ["N-11", "Waiting", "Gate"],
  ];
  return (
    <Frame title="Crews">
      <div className="text-[14px]">
        {rows.map(([crew, state, place]) => (
          <div key={crew} className="grid grid-cols-[64px_1fr_1fr] border-t border-bone/15 py-2">
            <span className="font-mono">{crew}</span>
            <span className={state === "On site" ? "text-amber" : "text-bone"}>{state}</span>
            <span>{place}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function PickScreen() {
  const rows = [
    ["Filter 20×25", "A2", "4"],
    ["LED head", "C1", "2"],
    ["Valve 2 in", "B3", "1"],
    ["Seal kit", "A1", "6"],
    ["Cable 10 m", "B1", "3"],
  ];
  return (
    <Frame title="Pick list">
      <div className="text-[14px]">
        {rows.map(([part, bin, qty]) => (
          <div key={part} className="grid grid-cols-[1fr_48px_32px] border-t border-bone/15 py-2">
            <span>{part}</span>
            <span className="text-bone/70">{bin}</span>
            <span className="text-right tabular-nums">{qty}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function TemplateScreen() {
  return (
    <div className="flex h-full w-full flex-col gap-2 bg-[#d5d0c6] p-3 text-[#6d6862]">
      <div className="flex items-center justify-between text-[12px]">
        <span>Dashboard</span>
        <span className="h-5 w-24 bg-[#bdb8ae]" />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-10 bg-[#c8c3b9]" />
        ))}
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1.2fr_1fr] gap-2">
        <div className="bg-[#c8c3b9]" />
        <div className="bg-[#c8c3b9]" />
      </div>
    </div>
  );
}

export const wallScreens = [
  { id: "map", title: "Dispatch map", w: 800, h: 500, node: <MapScreen /> },
  { id: "schedule", title: "Day schedule", w: 800, h: 500, node: <ScheduleScreen /> },
  { id: "model", title: "Model", w: 800, h: 500, node: <ModelScreen /> },
  { id: "inventory", title: "Parts", w: 720, h: 520, node: <InventoryScreen /> },
  { id: "kiosk", title: "Gate kiosk", w: 640, h: 760, node: <KioskScreen /> },
  { id: "watch", title: "Watch", w: 420, h: 420, node: <WatchScreen /> },
  { id: "flow", title: "Approval flow", w: 860, h: 360, node: <FlowScreen /> },
  { id: "analytics", title: "This week", w: 720, h: 460, node: <AnalyticsScreen /> },
  { id: "inspect", title: "Inspection", w: 420, h: 640, node: <InspectScreen /> },
  { id: "approve", title: "Approvals", w: 760, h: 460, node: <ApproveScreen /> },
  { id: "crew", title: "Crews", w: 640, h: 500, node: <CrewScreen /> },
  { id: "pick", title: "Pick list", w: 640, h: 460, node: <PickScreen /> },
  { id: "template", title: "Template", w: 640, h: 400, node: <TemplateScreen /> },
] as const;
