import type { ReactNode } from "react";

const label = "font-mono text-[13px] tracking-[0.14em] uppercase text-bone/80";

function Frame({ children, title, meta }: { children: ReactNode; title: string; meta?: string }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#221e1b] p-3.5 text-bone">
      <div className="flex items-center justify-between gap-3">
        <p className={label}>{title}</p>
        {meta ? <p className="font-mono text-[12px] text-bone/55">{meta}</p> : null}
      </div>
      <div className="mt-2.5 min-h-0 flex-1">{children}</div>
    </div>
  );
}

function Dot({ on }: { on?: boolean }) {
  return <span className={`inline-block h-2 w-2 rounded-full ${on ? "bg-amber" : "bg-bone/35"}`} />;
}

function Avatar({ text }: { text: string }) {
  return <span className="grid h-6 w-6 place-items-center rounded-full bg-bone/15 font-mono text-[10px] text-bone">{text}</span>;
}

export function MapScreen() {
  const crews = [
    { x: 92, y: 78, id: "14", place: "Pier 4" },
    { x: 210, y: 168, id: "06", place: "Unit B" },
    { x: 360, y: 110, id: "03", place: "Panel" },
    { x: 470, y: 250, id: "09", place: "Berth" },
    { x: 560, y: 190, id: "02", place: "Gate" },
  ];
  return (
    <Frame title="Dispatch map" meta="5 moving">
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <rect width="640" height="360" fill="#2a241f" />
        <g stroke="rgba(244,241,236,0.22)" strokeWidth="10">
          <path d="M0 70 H640 M0 150 H640 M0 230 H640 M0 310 H640 M90 0 V360 M210 0 V360 M360 0 V360 M500 0 V360" />
        </g>
        <g fill="#1c1916" stroke="rgba(244,241,236,0.45)" strokeWidth="1.4">
          <rect x="18" y="86" width="150" height="110" />
          <rect x="230" y="86" width="110" height="110" />
          <rect x="380" y="166" width="100" height="120" />
          <rect x="520" y="86" width="100" height="90" />
        </g>
        <path d="M40 300 H190 V120 H400 V230 H600" fill="none" stroke="#d9893b" strokeWidth="4" />
        {crews.map((crew) => (
          <g key={crew.id}>
            <circle cx={crew.x} cy={crew.y} r="14" fill="#f4f1ec" />
            <text x={crew.x} y={crew.y + 4} textAnchor="middle" fill="#14110f" fontSize="11" fontFamily="ui-monospace, monospace">
              {crew.id}
            </text>
            <text x={crew.x + 18} y={crew.y - 10} fill="#f4f1ec" fontSize="13" fontFamily="ui-sans-serif, system-ui">
              {crew.place}
            </text>
          </g>
        ))}
        <text x="18" y="28" fill="#f4f1ec" fontSize="18" fontFamily="ui-sans-serif, system-ui">
          North yard · live
        </text>
        <text x="18" y="348" fill="rgba(244,241,236,0.7)" fontSize="12" fontFamily="ui-monospace, monospace">
          N ↑ · 1:2000
        </text>
      </svg>
    </Frame>
  );
}

export function ScheduleScreen() {
  const rows = [
    { crew: "N-14", start: 4, span: 28, name: "Pier 4" },
    { crew: "N-06", start: 16, span: 26, name: "Unit B" },
    { crew: "N-03", start: 28, span: 22, name: "Panel 2" },
    { crew: "N-09", start: 8, span: 18, name: "Berth 2" },
    { crew: "N-02", start: 36, span: 24, name: "Shop" },
    { crew: "N-11", start: 22, span: 20, name: "Gate" },
    { crew: "N-08", start: 12, span: 16, name: "Roof B" },
  ];
  return (
    <Frame title="Day schedule" meta="07–15">
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-[64px_1fr] text-[12px] text-bone/60">
          <span />
          <div className="grid grid-cols-8">
            {["07", "08", "09", "10", "11", "12", "13", "14"].map((hour) => (
              <span key={hour}>{hour}</span>
            ))}
          </div>
        </div>
        {rows.map((row) => (
          <div key={row.crew} className="grid flex-1 grid-cols-[64px_1fr] items-center gap-2">
            <span className="flex items-center gap-1.5 font-mono text-[12px]">
              <Avatar text={row.crew.slice(2)} />
            </span>
            <div className="relative h-5 bg-bone/10">
              <span className="absolute inset-y-0 bg-amber" style={{ left: `${row.start}%`, width: `${row.span}%` }} />
              <span className="absolute inset-y-0 left-[62%] w-px bg-bone" />
              <span className="absolute inset-y-0 flex items-center px-1 text-[11px] text-ink" style={{ left: `${row.start}%` }}>
                {row.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function ModelScreen() {
  return (
    <Frame title="Model · level 02" meta="1:100">
      <svg viewBox="0 0 640 360" className="h-full w-full">
        <rect width="640" height="360" fill="#241f1b" />
        <g stroke="rgba(231,196,154,0.35)" strokeWidth="0.6">
          {Array.from({ length: 12 }, (_, index) => (
            <line key={`v${index}`} x1={40 + index * 48} y1="20" x2={40 + index * 48} y2="340" />
          ))}
          {Array.from({ length: 8 }, (_, index) => (
            <line key={`h${index}`} x1="20" y1={30 + index * 40} x2="620" y2={30 + index * 40} />
          ))}
        </g>
        <path d="M150 250 L320 160 L500 250 L320 340 Z" fill="#4a433c" stroke="#e7c49a" strokeWidth="1.6" />
        <path d="M150 250 L150 120 L320 30 L320 160" fill="#2a2622" stroke="#e7c49a" strokeWidth="1.6" />
        <path d="M320 30 L500 120 L500 250 L320 160" fill="#6a6258" stroke="#f0c48a" strokeWidth="1.6" />
        <path d="M200 200 L200 110 L290 64 L290 154" fill="#1c1916" stroke="#d9893b" strokeWidth="1.5" />
        <path d="M350 180 L440 130 L440 200 L350 250" fill="rgba(217,137,59,0.45)" stroke="#d9893b" strokeWidth="1.5" />
        <path d="M150 250 H40" stroke="#f4f1ec" strokeWidth="1" />
        <path d="M40 250 V120" stroke="#f4f1ec" strokeWidth="1" />
        <text x="46" y="112" fill="#f4f1ec" fontSize="13" fontFamily="ui-monospace, monospace">
          18.4 m
        </text>
        <text x="520" y="150" fill="#f4f1ec" fontSize="13" fontFamily="ui-monospace, monospace">
          Room B · HVAC
        </text>
        <text x="168" y="188" fill="#f6d7a8" fontSize="12" fontFamily="ui-monospace, monospace">
          Shaft
        </text>
        <text x="24" y="28" fill="#f4f1ec" fontSize="16" fontFamily="ui-monospace, monospace">
          LEVEL 02 · NORTH
        </text>
      </svg>
    </Frame>
  );
}

export function InventoryScreen() {
  const rows = [
    ["Filter 20×25", "A2", "12", "OK", false],
    ["LED head", "C1", "2", "Low", true],
    ["Valve 2 in", "B3", "15", "OK", false],
    ["Pump seal", "A1", "0", "Out", true],
    ["Badge", "D4", "40", "OK", false],
    ["Cable 10 m", "B1", "7", "OK", false],
    ["Gasket", "A4", "3", "Low", true],
    ["Relay", "C3", "18", "OK", false],
  ] as const;
  return (
    <Frame title="Parts" meta="8 bins">
      <div className="text-[15px]">
        <div className="grid grid-cols-[1.4fr_52px_48px_56px] pb-1 font-mono text-[11px] tracking-[0.12em] text-bone/45 uppercase">
          <span>Part</span>
          <span>Bin</span>
          <span>Qty</span>
          <span>State</span>
        </div>
        {rows.map(([part, bin, qty, state, warn]) => (
          <div key={part} className="grid grid-cols-[1.4fr_52px_48px_56px] items-center border-t border-bone/20 py-2">
            <span className="flex items-center gap-2">
              <Dot on={warn} />
              {part}
            </span>
            <span className="text-bone/70">{bin}</span>
            <span className="tabular-nums">{qty}</span>
            <span className={warn ? "text-amber" : "text-bone/80"}>{state}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function KioskScreen() {
  const queue = [
    ["N-14", "Pier 4", "On site"],
    ["N-06", "Unit B", "Due 09:00"],
    ["N-03", "Panel 2", "Waiting"],
    ["N-09", "Berth 2", "On site"],
    ["N-02", "Shop", "Due 13:00"],
    ["N-11", "Gate", "Waiting"],
    ["N-08", "Roof B", "On site"],
  ] as const;
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#100e0c] pt-4 text-bone">
      <div className="flex w-[84%] flex-1 flex-col bg-gradient-to-b from-[#8a8176] via-[#3a342e] to-[#2a2622] p-[7px] shadow-[0_18px_30px_rgba(0,0,0,0.45)]">
        <div className="flex min-h-0 flex-1 flex-col bg-[#14110f] px-5 py-4">
          <div className="flex items-center justify-between">
            <p className={label}>Gate</p>
            <p className="font-mono text-[12px] text-bone/55">14:02</p>
          </div>
          <p className="mt-3 text-[34px] leading-none tracking-[-0.045em]">Scan a badge</p>
          <div className="mt-4 h-16 w-full border-2 border-amber" />
          <div className="mt-4 flex min-h-0 flex-1 flex-col">
            {queue.map(([crew, place, state]) => (
              <div key={crew} className="flex flex-1 items-center justify-between border-t border-bone/15 text-[15px]">
                <span className="flex items-center gap-2">
                  <Avatar text={crew.slice(2)} />
                  <span>{place}</span>
                </span>
                <span className="flex items-center gap-2 text-[13px] text-bone/75">
                  <Dot on={state === "On site"} />
                  {state}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[12px] tracking-[0.12em] text-bone/55 uppercase">Hold the badge on the line</p>
        </div>
      </div>
      <div className="h-[7%] w-[7%] bg-gradient-to-r from-[#2a2622] via-[#8a8176] to-[#2a2622]" />
      <div className="mb-2 h-[2.5%] w-[42%] bg-[#3a342e]" />
    </div>
  );
}

export function WatchScreen() {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#100e0c]">
      <div className="absolute top-[3%] h-[94%] w-[34%] rounded-[28px] bg-gradient-to-b from-[#4a433c] via-[#1a1714] to-[#4a433c]" />
      <div className="absolute top-[7%] h-[8%] w-[46%] rounded-sm bg-[#2a2622]" />
      <div className="absolute bottom-[7%] h-[8%] w-[46%] rounded-sm bg-[#2a2622]" />
      <div className="relative z-10 flex h-[52%] w-[78%] items-center justify-center rounded-[22%] bg-gradient-to-br from-[#6a6258] to-[#1c1916] p-[8px] shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
        <div className="absolute top-[28%] -right-[7px] h-8 w-[8px] rounded-r bg-[#8a8176]" />
        <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[18%] bg-[#100e0c] text-bone">
          {Array.from({ length: 12 }, (_, index) => (
            <span
              key={index}
              className="absolute left-1/2 top-1/2 h-2.5 w-px bg-bone/70"
              style={{ transform: `translate(-50%, -50%) rotate(${index * 30}deg) translateY(-46px)` }}
            />
          ))}
          <p className="font-mono text-[12px] text-bone/60">14:02</p>
          <p className="mt-1 text-[20px] tracking-[-0.04em]">Pier 4</p>
          <p className="mt-2 flex items-center gap-1.5 text-[12px] text-amber">
            <Dot on />
            N-14 on site
          </p>
        </div>
      </div>
    </div>
  );
}

export function FlowScreen() {
  const nodes = [
    { name: "Opened", note: "WO-1842" },
    { name: "Crew", note: "N-14" },
    { name: ">$5k", note: "Rule" },
    { name: "Person", note: "AP-221" },
    { name: "Done", note: "Close" },
  ];
  return (
    <Frame title="Approval flow" meta="Night crane">
      <div className="flex h-full flex-col justify-center gap-3">
        <div className="flex items-center gap-2">
          {nodes.map((node, index) => (
            <div key={node.name} className="flex flex-1 items-center gap-2">
              <div className={`flex h-[72px] flex-1 flex-col items-center justify-center border ${index === 3 ? "border-amber bg-amber/15" : "border-bone/25 bg-[#2a241f]"}`}>
                <span className="text-[15px]">{node.name}</span>
                <span className="mt-1 font-mono text-[11px] text-bone/60">{node.note}</span>
              </div>
              {index < nodes.length - 1 ? <span className="h-px w-3 bg-amber" /> : null}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-[13px]">
          {[
            ["Open", "14"],
            ["With a person", "2"],
            ["Closed today", "9"],
          ].map(([name, value]) => (
            <div key={name} className="flex items-center justify-between border border-bone/15 px-3 py-2">
              <span className="text-bone/70">{name}</span>
              <span className="flex items-center gap-2 tabular-nums">
                <Dot on={name !== "Closed today"} />
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function AnalyticsScreen() {
  const bars = [42, 58, 48, 76, 54, 88, 70, 63];
  const days = ["M", "T", "W", "T", "F", "S", "S", "M"];
  return (
    <Frame title="Jobs closed" meta="This week">
      <div className="flex h-full gap-2">
        <div className="flex flex-col justify-between pb-5 font-mono text-[11px] text-bone/50">
          {["12", "8", "4", "0"].map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative flex min-h-0 flex-1 items-end gap-2 border-b border-l border-bone/30">
            {[25, 50, 75].map((mark) => (
              <span key={mark} className="absolute right-0 left-0 border-t border-bone/10" style={{ bottom: `${mark}%` }} />
            ))}
            {bars.map((height, index) => (
              <div key={index} className="relative z-10 flex h-full flex-1 flex-col justify-end">
                <div className={index === 5 ? "bg-amber" : "bg-bone/80"} style={{ height: `${height}%` }} />
              </div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-8 font-mono text-[12px] text-bone/60">
            {days.map((day, index) => (
              <span key={`${day}-${index}`} className="text-center">
                {day}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function InspectScreen() {
  const rows = [
    ["Arrive", true],
    ["Photos", true],
    ["Torque", true],
    ["Cover", false],
    ["Label", false],
    ["Sign-off", false],
  ] as const;
  return (
    <Frame title="Inspection" meta="Panel 2">
      <div className="mx-auto flex h-full w-[88%] flex-col border border-bone/25 bg-[#161311] p-3">
        <div className="flex items-center justify-between">
          <p className="text-[20px] tracking-[-0.03em]">Panel 2</p>
          <Avatar text="03" />
        </div>
        <p className="mt-1 font-mono text-[12px] text-bone/55">N-03 · 11:30</p>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {["Front", "Label", "Cover"].map((shot) => (
            <div key={shot} className="flex h-14 items-end bg-[#2a241f] p-1.5 text-[11px] text-bone/70">
              {shot}
            </div>
          ))}
        </div>
        <div className="mt-2">
          {rows.map(([row, done]) => (
            <div key={row} className="flex items-center justify-between border-t border-bone/15 py-2 text-[15px]">
              <span className="flex items-center gap-2">
                <Dot on={done} />
                {row}
              </span>
              <span className={`h-3.5 w-3.5 border ${done ? "border-amber bg-amber" : "border-bone/40"}`} />
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ApproveScreen() {
  const rows = [
    ["Replacement pump", "$4,800", "Ready", "14"],
    ["Night crane", "$6,400", "Needs a person", "06"],
    ["Filter set", "$860", "Ready", "03"],
    ["Lift rental", "$2,200", "Ready", "09"],
    ["Cable run", "$1,140", "Ready", "02"],
    ["Seal kit", "$640", "Ready", "11"],
  ] as const;
  return (
    <Frame title="Approvals" meta="Rule >$5k">
      <div className="flex h-full flex-col text-[15px]">
        {rows.map(([item, amount, state, who]) => (
          <div key={item} className="grid flex-1 grid-cols-[1fr_88px_150px_36px] items-center border-t border-bone/20">
            <span className="flex items-center gap-2">
              <Dot on={state !== "Ready"} />
              {item}
            </span>
            <span className="tabular-nums">{amount}</span>
            <span className={state === "Needs a person" ? "text-amber" : "text-bone/75"}>{state}</span>
            <Avatar text={who} />
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function CrewScreen() {
  const rows = [
    ["N-14", "On site", "Pier 4", "07:30"],
    ["N-06", "Scheduled", "Unit B", "09:00"],
    ["N-03", "Waiting", "Panel 2", "11:30"],
    ["N-09", "On site", "Berth 2", "07:50"],
    ["N-02", "Scheduled", "Shop", "13:00"],
    ["N-11", "Waiting", "Gate", "15:10"],
    ["N-08", "On site", "Roof B", "08:10"],
  ] as const;
  return (
    <Frame title="Crews" meta="7 active">
      <div className="text-[15px]">
        {rows.map(([crew, state, place, start]) => (
          <div key={crew} className="grid grid-cols-[72px_1fr_1fr_52px] items-center border-t border-bone/20 py-2">
            <span className="flex items-center gap-2 font-mono">
              <Avatar text={crew.slice(2)} />
            </span>
            <span className="flex items-center gap-2">
              <Dot on={state === "On site"} />
              <span className={state === "On site" ? "text-amber" : "text-bone"}>{state}</span>
            </span>
            <span>{place}</span>
            <span className="font-mono text-[12px] text-bone/60">{start}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function PickScreen() {
  const rows = [
    ["Filter 20×25", "A2", "4", "14"],
    ["LED head", "C1", "2", "06"],
    ["Valve 2 in", "B3", "1", "09"],
    ["Seal kit", "A1", "6", "03"],
    ["Cable 10 m", "B1", "3", "14"],
    ["Relay", "C3", "2", "02"],
    ["Gasket", "A4", "5", "11"],
  ] as const;
  return (
    <Frame title="Pick list" meta="Pier 4">
      <div className="text-[15px]">
        <div className="grid grid-cols-[1fr_48px_36px_40px] pb-1 font-mono text-[11px] tracking-[0.12em] text-bone/45 uppercase">
          <span>Part</span>
          <span>Bin</span>
          <span>Qty</span>
          <span>For</span>
        </div>
        {rows.map(([part, bin, qty, who]) => (
          <div key={part} className="grid grid-cols-[1fr_48px_36px_40px] items-center border-t border-bone/20 py-2">
            <span className="flex items-center gap-2">
              <Dot on={part === "LED head"} />
              {part}
            </span>
            <span className="text-bone/70">{bin}</span>
            <span className="tabular-nums">{qty}</span>
            <Avatar text={who} />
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
        <div className="flex flex-col gap-2">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-6 bg-[#c8c3b9]" />
          ))}
        </div>
      </div>
    </div>
  );
}

export const wallScreens = [
  { id: "map", title: "Dispatch map", w: 840, h: 520, node: <MapScreen /> },
  { id: "schedule", title: "Day schedule", w: 840, h: 520, node: <ScheduleScreen /> },
  { id: "model", title: "Model", w: 800, h: 500, node: <ModelScreen /> },
  { id: "inventory", title: "Parts", w: 760, h: 560, node: <InventoryScreen /> },
  { id: "kiosk", title: "Gate kiosk", w: 540, h: 880, node: <KioskScreen /> },
  { id: "watch", title: "Watch", w: 420, h: 680, node: <WatchScreen /> },
  { id: "flow", title: "Approval flow", w: 900, h: 420, node: <FlowScreen /> },
  { id: "analytics", title: "This week", w: 760, h: 500, node: <AnalyticsScreen /> },
  { id: "inspect", title: "Inspection", w: 440, h: 700, node: <InspectScreen /> },
  { id: "approve", title: "Approvals", w: 800, h: 500, node: <ApproveScreen /> },
  { id: "crew", title: "Crews", w: 700, h: 540, node: <CrewScreen /> },
  { id: "pick", title: "Pick list", w: 680, h: 520, node: <PickScreen /> },
  { id: "template", title: "Template", w: 640, h: 400, node: <TemplateScreen /> },
] as const;
