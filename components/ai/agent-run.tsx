import { auditLines, traceSteps } from "@/lib/ai";
import { returnsRun } from "@/lib/art/harbor-order";
import { AmberSeam } from "@/components/slab/graphite-slab";

const label = "font-mono text-[9.5px] tracking-[0.12em] text-[#f4f1ec]/50 uppercase";

function TracePane() {
  return (
    <div className="faint-grid relative h-full overflow-hidden bg-[#0f0d0b] px-5 pt-[22px] pb-12 font-mono text-[10.5px] text-[#e9dfcf]">
      <p className="mb-3 text-[10px] tracking-[0.08em] text-[#f4f1ec]/50 uppercase">Agent run · {returnsRun.desk} · run {returnsRun.id}</p>
      <ol>
        {traceSteps.map((step) => (
          <li key={`${step.time}-${step.kind}-${step.text}`} className="relative grid grid-cols-[58px_52px_minmax(0,1fr)] gap-2 border-l border-dashed border-[#f4f1ec]/25 py-[7px] pl-3">
            <span className={`absolute top-[13px] -left-[4px] size-[7px] rounded-full border ${step.tone === "limit" ? "border-[#d9893b] bg-[#d9893b] shadow-[0_0_8px_#d9893b]" : step.tone === "draft" ? "border-[#d9893b] bg-[#14110f]" : "border-[#f4f1ec]/70 bg-[#14110f]"}`} />
            <span className="text-[#f4f1ec]/45">{step.time}</span>
            <span className={`pt-px text-[9.5px] tracking-[0.08em] uppercase ${step.tone === "limit" || step.tone === "draft" ? "text-[#e9a35a]" : "text-[#f4f1ec]/70"}`}>{step.kind}</span>
            <span className={step.tone === "limit" ? "text-[#f3b673]" : step.tone === "reason" ? "font-sans text-[11.5px] leading-snug text-[#f4f1ec]/85" : "leading-snug"}>{step.text}</span>
          </li>
        ))}
      </ol>
      <p className="absolute right-5 bottom-[18px] left-5 flex gap-4 text-[10px] text-[#f4f1ec]/55">
        <span>Model calls {returnsRun.modelCalls}</span>
        <span>Tokens {returnsRun.tokens}</span>
        <span>Cost {returnsRun.cost}</span>
      </p>
    </div>
  );
}

function MemoPane() {
  return (
    <div className="relative h-full overflow-hidden bg-[#191613] pt-6 pr-[26px] pb-12 pl-8 text-[#f4f1ec]">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className={label}>ERP · Credit memo</p>
          <p className="mt-0.5 font-[family-name:var(--font-display)] text-[26px] leading-none font-medium tracking-[-0.02em]">{returnsRun.memo}</p>
        </div>
        <p className="shrink-0 bg-[#d9893b] px-2.5 py-1.5 text-[11px] font-semibold text-[#14110f]">Approved · {returnsRun.approver} · {returnsRun.approvedAt}</p>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2.5 border-y border-white/8 py-3 text-[12px]">
        <Field k="Customer" v="Harbor Supply Co." />
        <Field k="Order" v="SO-048213" />
        <Field k="Reason" v={returnsRun.reason} />
        <Field k="Amount" v={returnsRun.amount} />
      </div>
      <div className="mt-1 grid h-6 items-center font-mono text-[9.5px] tracking-[0.1em] text-[#f4f1ec]/45 uppercase" style={{ gridTemplateColumns: "68px minmax(0,1fr) 40px 78px", columnGap: 8 }}>
        <span>Item</span>
        <span>Description</span>
        <span className="text-right">Qty</span>
        <span className="text-right">Amount</span>
      </div>
      <div className="grid h-[29px] items-center border-b border-white/10 text-[12px] whitespace-nowrap" style={{ gridTemplateColumns: "68px minmax(0,1fr) 40px 78px", columnGap: 8 }}>
        <span className="font-mono text-[10.5px] text-[#f4f1ec]/70">{returnsRun.item}</span>
        <span className="overflow-hidden">{returnsRun.itemDescription}</span>
        <span className="text-right">{returnsRun.qty}</span>
        <span className="text-right">{returnsRun.amount}</span>
      </div>
      <p className={`${label} mt-5`}>Proposed by agent · reviewed by a person</p>
      <div className="mt-1.5 grid grid-cols-2 gap-2.5 text-[11.5px]">
        <div className="border border-white/10 px-2.5 py-2">
          <p className={label}>Agent</p>
          <p className="mt-1">Credit 6 units, file carrier claim</p>
        </div>
        <div className="border border-white/10 px-2.5 py-2">
          <p className={label}>Person</p>
          <p className="mt-1">Approved as proposed</p>
        </div>
      </div>
      <p className={`${label} mt-4`}>Audit log</p>
      <pre className="mt-1 font-mono text-[10.2px] leading-[1.7] text-[#f4f1ec]/75">{auditLines.join("\n")}</pre>
      <p className="absolute right-[26px] bottom-[18px] left-8 flex gap-4 text-[10.5px] text-[#f4f1ec]/60">
        <span>Eval set · returns {returnsRun.evalCases} cases</span>
        <span>Last change passed</span>
        <span>Daily limit {returnsRun.dailyLimit}</span>
      </p>
    </div>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0">
      <p className={label}>{k}</p>
      <p className="mt-0.5 leading-snug">{v}</p>
    </div>
  );
}

export function AgentCanvas({ seam = 46 }: { seam?: number }) {
  return (
    <div className="relative h-[540px] w-[820px] overflow-hidden bg-[#100e0c]">
      {seam > 0 ? (
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${seam}%` }}>
          <div className="h-full w-[377px]">
            <TracePane />
          </div>
        </div>
      ) : null}
      {seam < 100 ? (
        <div className="absolute inset-y-0 right-0 overflow-hidden" style={{ left: `${seam}%` }}>
          <div className="absolute inset-y-0 right-0 h-full" style={{ width: "max(100%, 443px)" }}>
            <MemoPane />
          </div>
        </div>
      ) : null}
      <AmberSeam at={seam} />
    </div>
  );
}

export function AgentStack() {
  return (
    <div className="overflow-hidden border border-white/10 bg-[#100e0c] shadow-[0_22px_50px_rgba(0,0,0,0.45)]">
      <div className="h-px bg-gradient-to-r from-[#f7f1e8] via-white/30 to-transparent" />
      <div className="faint-grid bg-[#0f0d0b] px-4 py-4 font-mono text-[12px] text-[#e9dfcf]">
        <p className="text-[11px] tracking-[0.08em] text-[#f4f1ec]/55 uppercase">Agent run · {returnsRun.desk} · run {returnsRun.id}</p>
        <ol className="mt-3 space-y-3">
          {traceSteps.map((step) => (
            <li key={`${step.time}-${step.kind}-${step.text}`} className="border-l border-dashed border-[#f4f1ec]/25 pl-3">
              <p className="text-[11px] text-[#f4f1ec]/45">
                {step.time} · <span className={step.tone === "limit" ? "text-[#f3b673]" : "text-[#f4f1ec]/70"}>{step.kind}</span>
              </p>
              <p className={`mt-0.5 leading-snug ${step.tone === "limit" ? "text-[#f3b673]" : ""}`}>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[11px] text-[#f4f1ec]/55">Model calls {returnsRun.modelCalls} · Tokens {returnsRun.tokens} · Cost {returnsRun.cost}</p>
      </div>
      <div className="amber-seam-h" />
      <div className="bg-[#191613] px-4 py-4 text-[#f4f1ec]">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[#f4f1ec]/50 uppercase">ERP · Credit memo</p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <p className="font-[family-name:var(--font-display)] text-[28px] leading-none font-medium tracking-[-0.03em]">{returnsRun.memo}</p>
          <p className="bg-[#d9893b] px-2.5 py-1.5 text-[12px] font-semibold text-[#14110f]">Approved · {returnsRun.approver} · {returnsRun.approvedAt}</p>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-3 text-[13px]">
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Customer</dt>
            <dd>Harbor Supply Co.</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Order</dt>
            <dd>SO-048213</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Reason</dt>
            <dd>{returnsRun.reason}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Amount</dt>
            <dd>{returnsRun.amount}</dd>
          </div>
        </dl>
        <p className="mt-3 text-[14px]">
          <span className="font-mono text-[12px] text-[#f4f1ec]/60">{returnsRun.item}</span> {returnsRun.itemDescription}
        </p>
        <p className="mt-1 text-[13px] text-[#f4f1ec]/75">Qty {returnsRun.qty} · {returnsRun.amount}</p>
        <div className="mt-4 grid gap-2 text-[13px] sm:grid-cols-2">
          <div className="border border-white/10 p-3">
            <p className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Agent</p>
            <p className="mt-1">Credit 6 units, file carrier claim</p>
          </div>
          <div className="border border-white/10 p-3">
            <p className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Person</p>
            <p className="mt-1">Approved as proposed</p>
          </div>
        </div>
        <p className="mt-4 font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Audit log</p>
        <pre className="mt-2 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#f4f1ec]/80">{auditLines.join("\n")}</pre>
        <p className="mt-4 text-[12px] text-[#f4f1ec]/65">Eval set · returns {returnsRun.evalCases} cases · Last change passed · Daily limit {returnsRun.dailyLimit}</p>
      </div>
    </div>
  );
}

export function LimitCrop() {
  const step = traceSteps.find((item) => item.tone === "limit");
  return (
    <div className="faint-grid bg-[#0f0d0b] p-4 font-mono text-[12px] text-[#f3b673]">
      <p className="text-[10px] tracking-[0.1em] text-[#f4f1ec]/45 uppercase">Limit</p>
      <p className="mt-3 flex items-start gap-2">
        <span className="mt-1 size-2 shrink-0 rounded-full bg-[#d9893b] shadow-[0_0_8px_#d9893b]" />
        <span>
          <span className="text-[#f4f1ec]/45">{step?.time} · </span>
          {step?.text}
        </span>
      </p>
    </div>
  );
}

export function ApprovalCrop() {
  return (
    <div className="bg-[#191613] p-4 text-[#f4f1ec]">
      <p className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">ERP · Credit memo</p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-[28px] leading-none font-medium">{returnsRun.memo}</p>
      <p className="mt-3 inline-block bg-[#d9893b] px-2.5 py-1.5 text-[12px] font-semibold text-[#14110f]">Approved · {returnsRun.approver} · {returnsRun.approvedAt}</p>
    </div>
  );
}

export function AuditCrop() {
  return (
    <div className="bg-[#191613] p-4">
      <p className="font-mono text-[10px] tracking-[0.12em] text-[#f4f1ec]/45 uppercase">Audit log</p>
      <pre className="mt-3 overflow-x-auto font-mono text-[12px] leading-relaxed text-[#f4f1ec]/80">{auditLines.join("\n")}</pre>
    </div>
  );
}

export function EvalCrop() {
  return (
    <div className="bg-[#191613] p-4 font-mono text-[13px] leading-relaxed text-[#f4f1ec]/80">
      <p>Eval set · returns {returnsRun.evalCases} cases</p>
      <p className="mt-1 text-[#e9a35a]">Last change passed</p>
    </div>
  );
}

export function CostCrop() {
  return (
    <div className="bg-[#0f0d0b] p-4 font-mono text-[13px] leading-relaxed text-[#f4f1ec]/80">
      <p>Model calls {returnsRun.modelCalls}</p>
      <p>Tokens {returnsRun.tokens}</p>
      <p className="text-[#e9a35a]">Cost {returnsRun.cost}</p>
      <p className="mt-3 text-[#e9a35a]">Daily limit {returnsRun.dailyLimit}</p>
    </div>
  );
}
