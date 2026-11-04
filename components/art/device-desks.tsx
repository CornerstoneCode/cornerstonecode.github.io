import { SitePlan } from "@/components/art/site-plan";
import { deskApprovals, deskBlocks, deskHours, deskOrders, deskStats } from "@/lib/art/field-desk";

const label = "font-mono text-[10px] tracking-[0.14em] uppercase";

export function LaptopDesk() {
  return (
    <div className="relative flex h-full w-full bg-[#14110f] text-bone">
      <aside className="flex w-14 shrink-0 flex-col items-center gap-3 border-r border-bone/10 py-4">
        <span className="h-2 w-2 bg-amber" />
        {["Desk", "Plan", "Crew", "Parts"].map((item, index) => (
          <span key={item} className={`flex h-8 w-8 items-center justify-center border text-[9px] ${index === 0 ? "border-amber text-amber" : "border-bone/15 text-bone/50"}`}>
            {item.slice(0, 1)}
          </span>
        ))}
      </aside>
      <div className="grid min-w-0 flex-1 grid-cols-[34%_1fr]">
        <section className="flex min-h-0 flex-col border-r border-bone/10 p-4">
          <p className={`${label} text-bone/55`}>Site plan</p>
          <div className="mt-3 min-h-0 flex-1">
            <SitePlan mode="ui" />
          </div>
        </section>
        <section className="flex min-h-0 flex-col gap-4 p-4">
          <header className="flex items-baseline justify-between">
            <p className="text-[20px] tracking-[-0.04em]">Field desk</p>
            <p className={`${label} text-bone/50`}>Tue · 14:02</p>
          </header>
          <div className="grid grid-cols-4 gap-2">
            {deskStats.map((stat) => (
              <div key={stat.label} className="border border-bone/10 bg-[#1c1916] px-3 py-2">
                <p className="text-[26px] leading-none tracking-[-0.04em]">{stat.value}</p>
                <p className={`${label} mt-1 text-bone/55`}>{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="border border-bone/10 px-3 py-2">
            <div className="grid grid-cols-[52px_1fr] gap-2">
              <span />
              <div className={`grid grid-cols-5 ${label} text-bone/45`}>
                {deskHours.map((hour) => (
                  <span key={hour}>{hour}</span>
                ))}
              </div>
              {deskBlocks.map((row) => (
                <div key={row.crew} className="contents">
                  <span className={`${label} text-bone/50`}>{row.crew}</span>
                  <div className="grid grid-cols-5 gap-1">
                    {row.jobs.map((on, index) => (
                      <span key={`${row.crew}-${index}`} className={`h-3 ${on ? "bg-amber/80" : "bg-bone/10"}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-bone/10">
            <div className="flex items-center justify-between border-b border-bone/10 px-3 py-2">
              <p className={`${label} text-bone/55`}>Work orders</p>
              <p className={`${label} text-bone/40`}>5 shown</p>
            </div>
            {deskOrders.map((order) => (
              <div key={order.id} className="grid grid-cols-[84px_1fr_1.2fr_52px_88px] items-center border-b border-bone/10 px-3 py-2.5 text-[13px] last:border-0">
                <span className="font-mono text-[11px] text-bone/50">{order.id}</span>
                <span>{order.place}</span>
                <span className="text-bone/75">{order.task}</span>
                <span className="font-mono text-[11px] text-bone/50">{order.crew}</span>
                <span className="text-right text-[11px]">
                  {order.state === "On site" ? <span className="bg-amber px-1.5 py-0.5 text-ink">{order.state}</span> : <span className="text-bone/55">{order.state}</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="min-h-0 flex-1 border border-bone/10 px-3 py-2 font-mono text-[12px] leading-7 text-bone/70">
            <p className={`${label} text-bone/45`}>Events</p>
            <p>14:02 job.opened pier-4</p>
            <p>14:06 crew.assigned n-14</p>
            <p>14:11 photo.stored</p>
            <p>14:18 note.drafted</p>
            <p>14:22 approval.requested ap-221</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {deskApprovals.map((row) => (
              <div key={row.id} className={`border px-3 py-2 ${row.state === "Needs a person" ? "border-amber/70" : "border-bone/10"}`}>
                <p className={`${label} text-bone/45`}>{row.id}</p>
                <p className="mt-1 text-[13px]">{row.item}</p>
                <p className="mt-2 flex items-baseline justify-between">
                  <span className="text-[18px] tracking-[-0.03em] tabular-nums">{row.amount}</span>
                  <span className={`text-[10px] ${row.state === "Needs a person" ? "text-amber" : "text-bone/50"}`}>{row.state}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-[#f0c48a]" style={{ left: "38%", boxShadow: "0 0 16px 2px rgba(217,137,59,0.9)" }} />
    </div>
  );
}

const checks = [
  { item: "Arrive", done: true },
  { item: "Photos", done: true },
  { item: "Parts", done: false },
  { item: "Sign-off", done: false },
] as const;

export function PhoneDesk() {
  return (
    <div className="relative flex h-full w-full flex-col bg-[#100e0c] px-4 pt-5 pb-4 text-bone">
      <div className="flex items-center justify-between text-[11px] text-bone/70">
        <span className="font-mono">14:02</span>
        <span className={label}>Field</span>
      </div>
      <p className={`${label} mt-6 text-amber`}>WO-1842</p>
      <h2 className="mt-1 text-[28px] leading-none tracking-[-0.045em]">Pier 4 lamp run</h2>
      <p className="mt-2 text-[13px] text-bone/70">Crew N-14 · on site since 07:30</p>
      <div className="mt-4 h-36 border border-bone/10">
        <SitePlan mode="ui" />
      </div>
      <ul className="mt-4">
        {checks.map((row) => (
          <li key={row.item} className="flex items-center justify-between border-t border-bone/10 py-3 text-[15px]">
            <span>{row.item}</span>
            <span className={`h-4 w-4 border ${row.done ? "border-amber bg-amber" : "border-bone/30"}`} />
          </li>
        ))}
      </ul>
      <div className="mt-auto border border-amber/60 p-3">
        <p className={`${label} text-amber`}>Approval rule: &gt;$5k</p>
        <p className="mt-2 text-[14px]">Night crane is $6,400. A person approves.</p>
        <div className="mt-3 flex justify-end">
          <span className="bg-amber px-3 py-1.5 text-[12px] font-semibold text-ink">Approve</span>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-[#f0c48a]" style={{ left: "38%", boxShadow: "0 0 14px 2px rgba(217,137,59,0.85)" }} />
    </div>
  );
}
