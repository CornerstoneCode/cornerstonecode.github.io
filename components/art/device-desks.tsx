import { SitePlan } from "@/components/art/site-plan";
import { deskApprovals, deskBlocks, deskHours, deskOrders, deskStats } from "@/lib/art/field-desk";

const label = "font-mono text-[10px] tracking-[0.14em] uppercase";

const orders = deskOrders.slice(0, 4);

export function LaptopDesk() {
  return (
    <div className="relative flex h-full w-full bg-[#14110f] text-bone">
      <aside className="flex w-12 shrink-0 flex-col items-center gap-2 border-r border-bone/10 py-3">
        <span className="h-2 w-2 bg-amber" />
        {["Desk", "Plan", "Crew", "Parts"].map((item, index) => (
          <span
            key={item}
            className={`flex h-7 w-7 items-center justify-center border text-[9px] ${index === 0 ? "border-amber text-amber" : "border-bone/15 text-bone/50"}`}
          >
            {item.slice(0, 1)}
          </span>
        ))}
      </aside>
      <div className="grid min-h-0 min-w-0 flex-1 grid-cols-[32%_1fr]">
        <section className="flex min-h-0 flex-col border-r border-bone/10 p-3">
          <p className={`${label} text-bone/55`}>Site plan</p>
          <div className="mt-2 min-h-0 flex-1">
            <SitePlan mode="ui" />
          </div>
        </section>
        <section className="grid min-h-0 grid-rows-[auto_auto_auto_auto_auto] content-start gap-1.5 p-2.5">
          <header className="flex items-baseline justify-between">
            <p className="text-[18px] tracking-[-0.04em]">Field desk</p>
            <p className={`${label} text-bone/50`}>Tue · 14:02</p>
          </header>
          <div className="grid grid-cols-4 gap-2">
            {deskStats.map((stat) => (
              <div key={stat.label} className="border border-bone/10 bg-[#1c1916] px-2.5 py-1.5">
                <div className="flex items-end justify-between gap-2">
                  <p className="text-[22px] leading-none tracking-[-0.04em]">{stat.value}</p>
                  <svg viewBox="0 0 44 18" className="h-4 w-10" aria-hidden="true">
                    <polyline points={stat.spark} fill="none" stroke="#d9893b" strokeWidth="1.4" />
                  </svg>
                </div>
                <p className={`${label} mt-1 text-bone/55`}>{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="border border-bone/10 px-2.5 py-1.5">
            <div className="grid grid-cols-[44px_1fr] gap-x-2 gap-y-1">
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
                      <span key={`${row.crew}-${index}`} className={`h-2.5 ${on ? "bg-amber/80" : "bg-bone/10"}`} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="border border-bone/10">
            <div className="flex items-center justify-between border-b border-bone/10 px-2.5 py-1.5">
              <p className={`${label} text-bone/55`}>Work orders</p>
              <p className={`${label} text-bone/40`}>{orders.length} shown</p>
            </div>
            {orders.map((order) => (
              <div key={order.id} className="grid grid-cols-[78px_1fr_1.1fr_64px_92px] items-center border-b border-bone/10 px-2.5 py-1.5 text-[12px] last:border-0">
                <span className="font-mono text-[10px] text-bone/50">{order.id}</span>
                <span>{order.place}</span>
                <span className="text-bone/75">{order.task}</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-bone/60">
                  <span className={`h-1.5 w-1.5 rounded-full ${order.state === "On site" ? "bg-amber" : order.state === "Waiting" ? "bg-bone/70" : "bg-bone/30"}`} />
                  {order.crew}
                </span>
                <span className="text-right text-[11px]">
                  {order.state === "On site" ? <span className="bg-amber px-1.5 py-0.5 text-ink">{order.state}</span> : <span className="text-bone/55">{order.state}</span>}
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {deskApprovals.map((row) => (
              <div key={row.id} className={`border px-2.5 py-1.5 ${row.state === "Needs a person" ? "border-amber/70" : "border-bone/10"}`}>
                <p className={`${label} text-bone/45`}>{row.id}</p>
                <p className="mt-0.5 text-[12px]">{row.item}</p>
                <p className="mt-1 flex items-baseline justify-between">
                  <span className="text-[16px] tracking-[-0.03em] tabular-nums">{row.amount}</span>
                  <span className={`text-[10px] ${row.state === "Needs a person" ? "text-amber" : "text-bone/50"}`}>{row.state}</span>
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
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
    <div className="flex h-full w-full flex-col bg-[#100e0c] px-3 pt-3 pb-3 text-bone">
      <div className="flex items-center justify-between text-[11px] text-bone/70">
        <span className="font-mono">14:02</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          <span className={label}>On site</span>
        </span>
      </div>
      <p className={`${label} mt-2 text-amber`}>WO-1842</p>
      <h2 className="mt-0.5 text-[20px] leading-none tracking-[-0.045em]">Pier 4 lamp run</h2>
      <p className="mt-1 flex items-center gap-2 text-[12px] text-bone/70">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-bone/15 font-mono text-[9px]">14</span>
        Crew N-14 · since 07:30
      </p>
      <div className="mt-1.5 h-14 shrink-0 border border-bone/10">
        <svg viewBox="0 0 300 64" className="h-full w-full" role="img" aria-label="Route from the yard to Pier 4">
          <rect width="300" height="64" fill="#14110f" />
          <rect x="8" y="10" width="70" height="44" fill="#1c1916" stroke="rgba(244,241,236,0.45)" />
          <rect x="92" y="10" width="78" height="44" fill="#241f1b" stroke="rgba(244,241,236,0.45)" />
          <rect x="184" y="10" width="108" height="44" fill="rgba(217,137,59,0.16)" stroke="#d9893b" />
          <path d="M16 46 H100 V22 H250" fill="none" stroke="#d9893b" strokeWidth="2" />
          <circle cx="28" cy="40" r="4" fill="#f4f1ec" />
          <circle cx="214" cy="22" r="4" fill="#d9893b" />
          <text x="14" y="22" fill="rgba(244,241,236,0.75)" fontSize="10" fontFamily="ui-monospace, monospace">
            Yard
          </text>
          <text x="98" y="22" fill="rgba(244,241,236,0.75)" fontSize="10" fontFamily="ui-monospace, monospace">
            Unit B
          </text>
          <text x="190" y="24" fill="#f4f1ec" fontSize="10" fontFamily="ui-monospace, monospace">
            Pier 4
          </text>
        </svg>
      </div>
      <ul className="mt-2">
        {checks.map((row) => (
          <li key={row.item} className="flex items-center justify-between border-t border-bone/10 py-1 text-[13px]">
            <span className="flex items-center gap-2">
              <span className={`h-1.5 w-1.5 rounded-full ${row.done ? "bg-amber" : "bg-bone/30"}`} />
              {row.item}
            </span>
            <span className={`h-3.5 w-3.5 border ${row.done ? "border-amber bg-amber" : "border-bone/30"}`} />
          </li>
        ))}
      </ul>
      <div className="mt-1.5 border border-amber/60 px-2.5 py-1.5">
        <p className={`${label} text-amber`}>Approval rule: &gt;$5k</p>
        <p className="mt-1 text-[12px]">Night crane is $6,400. A person approves.</p>
        <div className="mt-2 flex justify-end">
          <span className="bg-amber px-2.5 py-1 text-[11px] font-semibold text-ink">Approve</span>
        </div>
      </div>
    </div>
  );
}
