import { harborLines, harborOrder, modernDescription, terminalDescription } from "@/lib/art/harbor-order";
import { AmberSeam } from "@/components/slab/graphite-slab";

const label = "font-mono text-[9.5px] tracking-[0.12em] text-[#f4f1ec]/50 uppercase";

function TerminalPane() {
  return (
    <div
      className="relative h-full overflow-hidden bg-[#0b0805] px-[22px] pt-[26px] font-mono text-[11.5px] leading-[1.62] text-[#ffb257]"
      style={{ textShadow: "0 0 6px rgba(255,160,60,0.55)" }}
    >
      <div className="flex items-baseline justify-between gap-3 whitespace-nowrap">
        <span>{harborOrder.program}</span>
        <span>{harborOrder.screen}</span>
        <span>{harborOrder.date}</span>
      </div>
      <p className="text-right">{harborOrder.system}</p>
      <p className="mt-3.5 whitespace-nowrap">
        ORDER . . : <strong className="font-medium text-[#ffd39a]">{harborOrder.order}</strong>
        <span>{"     CUST : "}</span>
        <strong className="font-medium text-[#ffd39a]">{harborOrder.customerCode}</strong>
        <span className="term-cursor" />
      </p>
      <p className="whitespace-nowrap">SHIP TO . : {harborOrder.shipTo}</p>
      <p className="whitespace-nowrap">
        PO NO . . : {harborOrder.po}
        {"       "}TERMS: {harborOrder.termsCode}
      </p>
      <div className="mt-4 grid whitespace-nowrap" style={{ gridTemplateColumns: "28px 70px minmax(0,1fr) 40px", columnGap: 4 }}>
        <span>LN</span>
        <span>ITEM</span>
        <span>DESCRIPTION</span>
        <span className="text-right">QTY</span>
        {harborLines.map((row) => (
          <div key={row.line} className="contents">
            <span>{row.line}</span>
            <span>{row.item}</span>
            <span className="overflow-hidden">{terminalDescription(row.description)}</span>
            <span className="text-right">{row.qty}</span>
          </div>
        ))}
      </div>
      <p className="mt-[18px] whitespace-nowrap">ORDER TOTAL . . . . . . . . {harborOrder.totalPlain}</p>
      <p className="absolute bottom-[26px] left-[22px] text-[#c98a3f]">F3=EXIT&nbsp;&nbsp;F4=PROMPT&nbsp;&nbsp;F6=ADD&nbsp;&nbsp;F12=CANCEL</p>
      <div className="scanlines pointer-events-none absolute inset-0" />
    </div>
  );
}

function ModernPane() {
  return (
    <div className="relative h-full bg-[#191613] pt-[26px] pr-7 pb-14 pl-[34px] text-[12px] text-[#f4f1ec]">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className={label}>Order</p>
          <p className="mt-0.5 font-[family-name:var(--font-display)] text-[26px] leading-none font-medium tracking-[-0.02em]">{harborOrder.so}</p>
        </div>
        <p className="shrink-0 rounded-full border border-[#d9893b]/35 px-[9px] py-[5px] text-[11px] text-[#d9893b]">● In fulfillment</p>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2.5 border-y border-white/8 py-3">
        <Stat k="Customer" v={harborOrder.customer} />
        <Stat k="PO" v={harborOrder.po} />
        <Stat k="Terms" v={harborOrder.terms} />
        <Stat k="Ship" v={harborOrder.ship} />
      </div>
      <div className="mt-1">
        <div className="grid h-6 items-center border-b border-white/[0.06] font-mono text-[9.5px] tracking-[0.1em] text-[#f4f1ec]/45 uppercase" style={{ gridTemplateColumns: "58px minmax(0,1fr) 30px 66px 74px", columnGap: 8 }}>
          <span>Item</span>
          <span>Description</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Amount</span>
          <span>Status</span>
        </div>
        {harborLines.map((row) => (
          <div key={row.item} className="grid h-[29px] items-center border-b border-white/[0.06] text-[11px] whitespace-nowrap" style={{ gridTemplateColumns: "58px minmax(0,1fr) 30px 66px 74px", columnGap: 8 }}>
            <span className="font-mono text-[10.5px] text-[#f4f1ec]/70">{row.item}</span>
            <span className="overflow-hidden">{modernDescription(row.description)}</span>
            <span className="text-right">{row.qty}</span>
            <span className="text-right">{row.amount}</span>
            <span className={`w-fit rounded-full px-[7px] py-[3px] text-[10px] ${row.status === "Picking" ? "bg-[#d9893b]/15 text-[#e9a35a]" : "bg-[#f4f1ec]/8 text-[#f4f1ec]/75"}`}>{row.status}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className={label}>Order total</p>
        <p className="font-[family-name:var(--font-display)] text-[22px] leading-none font-medium tracking-[-0.02em]">{harborOrder.total}</p>
      </div>
      <div className="absolute right-7 bottom-[18px] left-[34px] flex items-center gap-[18px] text-[11px] text-[#f4f1ec]/70">
        <span>History</span>
        <span>Documents</span>
        <span>API</span>
        <span className="ml-auto font-mono text-[9.5px] tracking-[0.12em] text-[#d9893b] uppercase">Same record · new system</span>
      </div>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0">
      <p className={label}>{k}</p>
      <p className="mt-0.5 leading-snug">{v}</p>
    </div>
  );
}

/** Desktop picture: one order, seam at `seam` percent from the left. */
export function OrderCanvas({ seam = 44 }: { seam?: number }) {
  return (
    <div className="relative h-[540px] w-[820px] overflow-hidden bg-[#100e0c]">
      {seam > 0 ? (
        <div className="absolute inset-y-0 left-0 overflow-hidden bg-[#0b0805]" style={{ width: `${seam}%` }}>
          <div className="h-full w-[361px]">
            <TerminalPane />
          </div>
        </div>
      ) : null}
      {seam < 100 ? (
        <div className="absolute inset-y-0 right-0 overflow-hidden bg-[#191613]" style={{ left: `${seam}%` }}>
          <div className="absolute inset-y-0 right-0 h-full" style={{ width: "max(100%, 459px)" }}>
            <ModernPane />
          </div>
        </div>
      ) : null}
      <AmberSeam at={seam} />
    </div>
  );
}

function MobileLine({ row }: { row: (typeof harborLines)[number] }) {
  const picking = row.status === "Picking";
  return (
    <div className="grid grid-cols-[72px_minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 border-b border-white/10 py-2 text-[13px]">
      <span className="font-mono text-[12px] text-[#f4f1ec]/70">{row.item}</span>
      <span className="text-[#f4f1ec]">{modernDescription(row.description)}</span>
      <span className={`rounded-full px-2 py-0.5 text-[11px] ${picking ? "bg-[#d9893b]/15 text-[#e9a35a]" : "bg-white/8 text-[#f4f1ec]/80"}`}>{row.status}</span>
      <span className="col-start-2 font-mono text-[11px] text-[#f4f1ec]/55">Qty {row.qty}</span>
      <span className="text-right font-mono text-[12px]">{row.amount}</span>
    </div>
  );
}

/** Phone picture: the same record, restacked, with a horizontal seam. */
export function OrderStack() {
  return (
    <div className="overflow-hidden border border-white/10 bg-[#100e0c] shadow-[0_22px_50px_rgba(0,0,0,0.45)]">
      <div className="h-px bg-gradient-to-r from-[#f7f1e8] via-white/30 to-transparent" />
      <div
        className="relative bg-[#0b0805] px-4 py-4 font-mono text-[12px] leading-relaxed text-[#ffb257]"
        style={{ textShadow: "0 0 6px rgba(255,160,60,0.45)" }}
      >
        <p className="text-[11px] tracking-[0.08em] text-[#ffd39a]">{harborOrder.program} · {harborOrder.screen}</p>
        <p className="mt-2 text-[15px] text-[#ffd39a]">
          {harborOrder.order}
          <span className="term-cursor" />
        </p>
        <p className="mt-1 text-[#ffb257]/90">{harborOrder.shipTo}</p>
        <p>PO {harborOrder.po} · {harborOrder.termsCode}</p>
        <ul className="mt-3 space-y-1 text-[12px]">
          {harborLines.map((row) => (
            <li key={row.line} className="flex justify-between gap-3">
              <span className="min-w-0 truncate">{row.item} {terminalDescription(row.description)}</span>
              <span className="shrink-0">{row.qty}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[#ffd39a]">TOTAL {harborOrder.totalPlain}</p>
        <p className="mt-2 text-[11px] text-[#c98a3f]">F3=EXIT  F4=PROMPT  F6=ADD  F12=CANCEL</p>
        <div className="scanlines pointer-events-none absolute inset-0" />
      </div>
      <div className="amber-seam-h" />
      <div className="bg-[#191613] px-4 py-4 text-[#f4f1ec]">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#f4f1ec]/50 uppercase">Order</p>
            <p className="font-[family-name:var(--font-display)] text-[28px] leading-none font-medium tracking-[-0.03em]">{harborOrder.so}</p>
          </div>
          <p className="rounded-full border border-[#d9893b]/40 px-2.5 py-1 text-[11px] text-[#d9893b]">● In fulfillment</p>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-3 text-[13px]">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Customer</dt>
            <dd>{harborOrder.customer}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">PO</dt>
            <dd>{harborOrder.po}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Terms</dt>
            <dd>{harborOrder.terms}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Ship</dt>
            <dd>{harborOrder.ship}</dd>
          </div>
        </dl>
        <div className="mt-1">
          {harborLines.map((row) => (
            <MobileLine key={row.item} row={row} />
          ))}
        </div>
        <div className="mt-4 flex items-end justify-between">
          <p className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/50 uppercase">Order total</p>
          <p className="font-[family-name:var(--font-display)] text-[26px] leading-none font-medium">{harborOrder.total}</p>
        </div>
        <p className="mt-4 text-right font-mono text-[10px] tracking-[0.14em] text-[#d9893b] uppercase">Same record · new system</p>
      </div>
    </div>
  );
}
