import { SitePlan } from "@/components/art/site-plan";
import { deskApprovals, deskBlocks, deskHours, deskOrders, deskStats, navItems } from "@/lib/art/field-desk";

function Spark({ points, blueprint }: { points: string; blueprint: boolean }) {
  return (
    <svg viewBox="0 0 44 18" className="mt-1 h-4 w-11" aria-hidden="true">
      <polyline points={points} fill="none" stroke={blueprint ? "#e7c49a" : "#d9893b"} strokeWidth="1.4" />
    </svg>
  );
}

export function FieldDesk({ mode }: { mode: "ui" | "blueprint" }) {
  const blueprint = mode === "blueprint";
  const shell = blueprint ? "bg-[#100e0c] text-[#f4f1ec]" : "bg-[#161311] text-bone";
  const hair = blueprint ? "border-[#e7c49a]/50" : "border-bone/10";
  const mute = blueprint ? "text-[#e7c49a]" : "text-bone/65";
  const label = "font-mono text-[9px] tracking-[0.14em] uppercase";
  const dim = blueprint ? "text-[#f0c48a]" : "text-bone/45";

  return (
    <div className={`grid h-full w-full ${shell}`} style={{ gridTemplateColumns: "38% 1fr" }}>
      <div className={`flex min-h-0 border-r ${hair}`}>
      <nav className="flex w-11 shrink-0 flex-col items-center gap-2 py-3">
        <span className={`mb-1 h-2 w-2 ${blueprint ? "border border-[#e7c49a]" : "bg-amber"}`} />
        {navItems.map((item, index) => (
          <span
            key={item}
            className={`flex h-7 w-7 items-center justify-center border text-[9px] ${index === 0 ? (blueprint ? "border-[#e7c49a] text-[#e7c49a]" : "border-amber text-amber") : `${hair} ${mute}`}`}
          >
            {item.slice(0, 1)}
          </span>
        ))}
        <span className={`${label} mt-auto ${dim}`}>44</span>
      </nav>
        <section className="flex min-h-0 min-w-0 flex-1 flex-col p-2.5">
          <div className="flex items-baseline justify-between">
            <p className={`${label} ${mute}`}>Site plan</p>
            <p className={`${label} ${dim}`}>6 zones</p>
          </div>
          <div className="mt-1.5 min-h-0 flex-1">
            <SitePlan mode={mode} />
          </div>
        </section>
      </div>
        <section className="flex min-h-0 flex-col gap-2 p-2.5">
          <header className="flex items-center gap-2">
            <p className="text-[13px] tracking-[-0.03em]">Field desk</p>
            <div className={`flex h-7 min-w-0 flex-1 items-center border px-2 ${hair}`}>
              <span className={`${label} ${mute}`}>Search orders, crews, bins</span>
            </div>
            <span className={`${label} ${mute}`}>14:02</span>
          </header>
          <div className="grid grid-cols-4 gap-1.5">
            {deskStats.map((stat) => (
              <div key={stat.label} className={`border px-2 py-1.5 ${hair} ${blueprint ? "" : "bg-[#1c1916]"}`}>
                <div className="flex items-start justify-between">
                  <p className="text-[18px] leading-none tracking-[-0.04em]">{stat.value}</p>
                  <Spark points={stat.spark} blueprint={blueprint} />
                </div>
                <p className={`${label} mt-1 ${mute}`}>{stat.label}</p>
              </div>
            ))}
          </div>
          <div className={`border px-2 py-1.5 ${hair}`}>
            <div className="flex items-baseline justify-between">
              <p className={`${label} ${mute}`}>Today</p>
              <p className={`${label} ${dim}`}>window: 6 h</p>
            </div>
            <div className="mt-1.5 grid grid-cols-[44px_1fr] gap-1.5">
              <span />
              <div className={`grid grid-cols-5 ${label} ${mute}`}>
                {deskHours.map((hour) => (
                  <span key={hour}>{hour}</span>
                ))}
              </div>
              {deskBlocks.map((row) => (
                <div key={row.crew} className="contents">
                  <span className={`flex items-center gap-1 ${label} ${mute}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${blueprint ? "border border-[#e7c49a]" : "bg-amber"}`} />
                    {row.crew.slice(2)}
                  </span>
                  <div className="grid grid-cols-5 gap-1">
                    {row.jobs.map((on, index) => (
                      <span key={`${row.crew}-${index}`} className={`h-2.5 ${on ? (blueprint ? "border border-[#e7c49a]" : "bg-amber/85") : blueprint ? "border border-bone/20" : "bg-bone/10"}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={`min-h-0 border ${hair}`}>
            <div className={`flex items-center justify-between border-b px-2 py-1 ${hair}`}>
              <p className={`${label} ${mute}`}>Work orders</p>
              <p className={`${label} ${dim}`}>roster: 14 fields</p>
            </div>
            {deskOrders.map((order) => (
              <div key={order.id} className={`grid grid-cols-[62px_16px_1fr_1.1fr_36px_72px] items-center border-b px-2 py-[3px] text-[11px] last:border-0 ${hair}`}>
                <span className={`font-mono text-[9px] ${mute}`}>{order.id}</span>
                <span className={`h-1.5 w-1.5 rounded-full ${order.state === "On site" ? "bg-amber" : order.state === "Waiting" ? "border border-bone/40" : "bg-bone/40"}`} />
                <span>{order.place}</span>
                <span className={blueprint ? "text-[#f4f1ec]/80" : "text-bone/75"}>{order.task}</span>
                <span className={`flex h-4 w-4 items-center justify-center rounded-full border text-[8px] ${hair}`}>{order.crew.slice(2)}</span>
                <span className={`text-right text-[10px] ${order.state === "On site" ? "text-amber" : mute}`}>{order.state}</span>
              </div>
            ))}
          </div>
          <div className={`border ${hair}`}>
            <div className={`flex items-center justify-between border-b px-2 py-1 ${hair}`}>
              <p className={`${label} ${mute}`}>Approvals</p>
              <p className={`${label} ${dim}`}>rule: &gt;$5k</p>
            </div>
            {deskApprovals.map((row) => (
              <div key={row.id} className={`grid grid-cols-[52px_1fr_64px_92px] items-center border-b px-2 py-1 text-[11px] last:border-0 ${hair}`}>
                <span className={`font-mono text-[9px] ${mute}`}>{row.id}</span>
                <span>{row.item}</span>
                <span className="tabular-nums">{row.amount}</span>
                <span className={`text-right text-[10px] ${row.state === "Needs a person" ? "text-amber" : mute}`}>{row.state}</span>
              </div>
            ))}
          </div>
        </section>
    </div>
  );
}

export function DeskFace() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#100e0c]">
      <FieldDesk mode="ui" />
      <div className="absolute inset-0" style={{ clipPath: "inset(0 62% 0 0)" }}>
        <FieldDesk mode="blueprint" />
      </div>
      <div
        className="absolute top-0 bottom-0"
        style={{
          left: "38%",
          width: 2,
          background: "#f6d7a8",
          boxShadow: "0 0 10px 2px rgba(217,137,59,0.95), 0 0 28px 8px rgba(217,137,59,0.45)",
        }}
      />
    </div>
  );
}

export function DeskSlab() {
  return <DeskFace />;
}
