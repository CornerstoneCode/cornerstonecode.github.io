import { SitePlan } from "@/components/art/site-plan";
import { deskApprovals, deskBlocks, deskHours, deskOrders, deskStats } from "@/lib/art/field-desk";

export function FieldDesk({ mode }: { mode: "ui" | "blueprint" }) {
  const blueprint = mode === "blueprint";
  const shell = blueprint
    ? "border border-[#e7c49a]/70 bg-[#100e0c] text-[#f4f1ec]"
    : "border border-bone/10 bg-[#161311] text-bone";
  const hair = blueprint ? "border-[#e7c49a]/45" : "border-bone/10";
  const mute = blueprint ? "text-[#e7c49a]" : "text-bone/60";
  const label = "font-mono text-[10px] tracking-[0.14em] uppercase";

  return (
    <div className={`flex h-full w-full flex-col ${shell}`}>
      <header className={`flex h-11 shrink-0 items-center justify-between border-b px-4 ${hair}`}>
        <div className="flex items-center gap-3">
          <span className={`h-2 w-2 ${blueprint ? "border border-[#e7c49a]" : "bg-amber"}`} />
          <span className={`${label} ${mute}`}>Field desk</span>
        </div>
        <span className={`${label} ${mute}`}>Tue · 14:02</span>
        <span className={`text-[12px] ${blueprint ? "text-[#f4f1ec]" : "text-bone/80"}`}>North yard</span>
      </header>
      <div className="grid min-h-0 flex-1" style={{ gridTemplateColumns: "38% 1fr" }}>
        <section className={`flex min-h-0 flex-col border-r p-3 ${hair}`}>
          <div className="flex items-baseline justify-between">
            <p className={`${label} ${mute}`}>Site plan</p>
            <p className={`${label} ${mute}`}>6 zones</p>
          </div>
          <div className="mt-2 min-h-0 flex-1">
            <SitePlan mode={mode} />
          </div>
          {blueprint ? <p className={`${label} mt-2 text-[#e7c49a]`}>site plan: 6 zones · 1:200</p> : null}
        </section>
        <section className="flex min-h-0 flex-col gap-3 p-3">
          <div className="grid grid-cols-4 gap-2">
            {deskStats.map((stat) => (
              <div key={stat.label} className={`border px-2.5 py-1.5 ${hair} ${blueprint ? "" : "bg-[#1c1916]"}`}>
                <p className={`text-[22px] leading-none tracking-[-0.04em] ${blueprint ? "text-[#f4f1ec]" : "text-bone"}`}>{stat.value}</p>
                <p className={`${label} mt-1 ${mute}`}>{stat.label}</p>
              </div>
            ))}
          </div>
          <div className={`border px-2.5 py-2 ${hair}`}>
            <div className="flex items-baseline justify-between">
              <p className={`${label} ${mute}`}>Today</p>
              {blueprint ? <p className={`${label} text-[#e7c49a]`}>window: 6 hours</p> : <p className={`${label} ${mute}`}>07:00–15:00</p>}
            </div>
            <div className="mt-2 grid grid-cols-[52px_1fr] gap-2">
              <div />
              <div className={`grid grid-cols-5 ${label} ${mute}`}>
                {deskHours.map((hour) => (
                  <span key={hour}>{hour}</span>
                ))}
              </div>
              {deskBlocks.map((row) => (
                <div key={row.crew} className="contents">
                  <span className={`${label} ${mute}`}>{row.crew}</span>
                  <div className="grid grid-cols-5 gap-1">
                    {row.jobs.map((on, index) => (
                      <span key={`${row.crew}-${index}`} className={`h-3 ${on ? (blueprint ? "border border-[#e7c49a]" : "bg-amber/80") : blueprint ? "border border-bone/15" : "bg-bone/10"}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={`min-h-0 flex-1 border ${hair}`}>
            <div className={`flex items-center justify-between border-b px-2.5 py-1.5 ${hair}`}>
              <p className={`${label} ${mute}`}>Work orders</p>
              {blueprint ? <p className={`${label} text-[#e7c49a]`}>crew roster: 14 fields</p> : <p className={`${label} ${mute}`}>5 shown</p>}
            </div>
            <table className="w-full text-left text-[12px]">
              <tbody>
                {deskOrders.map((order) => (
                  <tr key={order.id} className={`border-b last:border-0 ${hair}`}>
                    <td className={`px-2.5 py-1.5 font-mono text-[10px] ${mute}`}>{order.id}</td>
                    <td className="px-2 py-1.5">{order.place}</td>
                    <td className={`px-2 py-1.5 ${blueprint ? "text-[#f4f1ec]/80" : "text-bone/75"}`}>{order.task}</td>
                    <td className={`px-2 py-1.5 font-mono text-[10px] ${mute}`}>{order.crew}</td>
                    <td className="px-2.5 py-1.5 text-right">
                      <span className={order.state === "On site" ? (blueprint ? "text-[#e7c49a]" : "bg-amber px-1.5 py-0.5 text-[10px] text-ink") : `text-[10px] ${mute}`}>{order.state}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`border ${hair}`}>
            <div className={`flex items-center justify-between border-b px-2.5 py-1.5 ${hair}`}>
              <p className={`${label} ${mute}`}>Approvals</p>
              <p className={`${label} ${blueprint ? "text-[#e7c49a]" : mute}`}>approval rule: &gt;$5k</p>
            </div>
            {deskApprovals.map((row) => (
              <div key={row.id} className={`grid grid-cols-[64px_1fr_72px_88px] items-center border-b px-2.5 py-1.5 text-[12px] last:border-0 ${hair}`}>
                <span className={`font-mono text-[10px] ${mute}`}>{row.id}</span>
                <span>{row.item}</span>
                <span className="tabular-nums">{row.amount}</span>
                <span className={`text-right text-[10px] ${row.state === "Needs a person" ? "text-amber" : mute}`}>{row.state}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function DeskSlab() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#100e0c] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
      <FieldDesk mode="ui" />
      <div className="absolute inset-0" style={{ clipPath: "inset(0 62% 0 0)" }}>
        <FieldDesk mode="blueprint" />
      </div>
      <div
        className="absolute top-0 bottom-0 w-px bg-[#f0c48a]"
        style={{
          left: "38%",
          boxShadow: "0 0 12px 2px rgba(217,137,59,0.85), 0 0 28px 6px rgba(217,137,59,0.35)",
        }}
      />
    </div>
  );
}
