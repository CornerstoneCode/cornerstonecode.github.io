import { leadDiff } from "@/lib/lead";
import { AmberSeam } from "@/components/slab/graphite-slab";

const checks = ["Spec 3/4", "Tests", "Standards"] as const;

function SpecPane() {
  return (
    <div className="faint-grid h-full overflow-hidden bg-[#0f0d0b] px-6 py-6 font-mono text-[11px] leading-[1.6] text-[#e9dfcf]">
      <p className="mb-2.5 text-[10px] tracking-[0.06em] text-[#f4f1ec]/45">
        specs/ <span className="text-[#f4f1ec]">partner-portal-auth.md</span>
      </p>
      <p className="mt-3 text-[#d9893b]">## Goal</p>
      <p className="mt-1 whitespace-pre-line">{"Partners sign in with their own company SSO.\nNo shared passwords. No new user table."}</p>
      <p className="mt-3 text-[#d9893b]">## Decided</p>
      <p className="mt-1">
        <span className="mr-1 border border-[#d9893b] px-[5px] text-[#f3b673]">ADR-014</span>
        OIDC through the existing IdP. Rejected: custom auth (owns too much), magic links (no offboarding).
      </p>
      <p className="mt-3 text-[#d9893b]">## Acceptance</p>
      <p className="mt-1 whitespace-pre-line text-[#f4f1ec]/80">
        {"[x] Partner admin can remove a user\n[x] Session ends within 5 min of removal\n[x] Every sign-in is written to the audit log\n[ ] Load test at 3x current partners"}
      </p>
      <p className="mt-3 text-[#d9893b]">## Out of scope</p>
      <p className="mt-1">Billing. Partner self-signup.</p>
    </div>
  );
}

function PrPane() {
  return (
    <div className="relative h-full overflow-hidden bg-[#181512] pt-[22px] pr-6 pb-14 pl-[30px] text-[#f4f1ec]">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] text-[#f4f1ec]/50">PR 214</span>
        <p className="font-[family-name:var(--font-display)] text-[21px] leading-tight font-medium tracking-[-0.02em]">Partner SSO through the existing IdP</p>
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] text-[#f4f1ec]/70">
        <span className="text-[#e9a35a]">Written by a coding agent</span>
        <span>From spec partner-portal-auth.md</span>
        <span>3 files · +38 −11</span>
      </p>
      <div className="mt-3.5 overflow-hidden border border-white/[0.07] font-mono text-[10.6px] leading-[1.72]">
        {leadDiff.map((line) => (
          <div
            key={`${line.kind}-${line.text}`}
            className={`flex whitespace-pre ${line.kind === "file" ? "bg-white/[0.03] text-[#f4f1ec]/70" : line.kind === "add" ? "bg-[rgba(217,137,59,0.07)] text-[#efe6d8]" : "bg-white/[0.02] text-[#f4f1ec]/45 line-through decoration-[#f4f1ec]/40"}`}
          >
              <span className={`inline-block w-3.5 shrink-0 pl-2 ${line.kind === "add" ? "text-[#d9893b]" : "text-[#f4f1ec]/40"}`}>
              {line.kind === "add" ? "+" : line.kind === "del" ? "-" : ""}
            </span>
            <span className="overflow-hidden pr-2">{line.text}</span>
          </div>
        ))}
      </div>
      <div className="absolute right-6 bottom-[18px] left-[30px] flex items-center gap-3.5 text-[10.5px] text-[#f4f1ec]/80">
        {checks.map((item) => (
          <span key={item}>✓ {item}</span>
        ))}
        <span className="ml-auto bg-[#d9893b] px-2.5 py-1.5 text-[11px] font-semibold text-[#14110f]">Approved by tech lead · ADR-014</span>
      </div>
    </div>
  );
}

export function SpecPrCanvas({ seam = 40 }: { seam?: number }) {
  return (
    <div className="relative h-[540px] w-[820px] overflow-hidden bg-[#100e0c]">
      {seam > 0 ? (
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${seam}%` }}>
          <div className="h-full w-[328px]">
            <SpecPane />
          </div>
        </div>
      ) : null}
      {seam < 100 ? (
        <div className="absolute inset-y-0 right-0 overflow-hidden" style={{ left: `${seam}%` }}>
          <div className="absolute inset-y-0 right-0 h-full" style={{ width: "max(100%, 492px)" }}>
            <PrPane />
          </div>
        </div>
      ) : null}
      <AmberSeam at={seam} />
    </div>
  );
}

export function SpecPrStack() {
  return (
    <div className="overflow-hidden border border-white/10 bg-[#100e0c] shadow-[0_22px_50px_rgba(0,0,0,0.45)]">
      <div className="h-px bg-gradient-to-r from-[#f7f1e8] via-white/30 to-transparent" />
      <div className="faint-grid bg-[#0f0d0b] px-4 py-4 font-mono text-[12px] leading-relaxed text-[#e9dfcf]">
        <p className="text-[11px] text-[#f4f1ec]/50">
          specs/ <span className="text-[#f4f1ec]">partner-portal-auth.md</span>
        </p>
        <p className="mt-3 text-[11px] tracking-[0.08em] text-[#d9893b] uppercase">Goal</p>
        <p className="mt-1">Partners sign in with their own company SSO. No shared passwords. No new user table.</p>
        <p className="mt-3 text-[11px] tracking-[0.08em] text-[#d9893b] uppercase">Decided</p>
        <p className="mt-1">
          <span className="mr-1 border border-[#d9893b] px-1 text-[#f3b673]">ADR-014</span>
          OIDC through the existing IdP. Rejected: custom auth, magic links.
        </p>
        <p className="mt-3 text-[11px] tracking-[0.08em] text-[#d9893b] uppercase">Acceptance</p>
        <ul className="mt-1 space-y-1 text-[#f4f1ec]/85">
          <li>[x] Partner admin can remove a user</li>
          <li>[x] Session ends within 5 min of removal</li>
          <li>[x] Every sign-in is written to the audit log</li>
          <li>[ ] Load test at 3x current partners</li>
        </ul>
        <p className="mt-3 text-[11px] tracking-[0.08em] text-[#d9893b] uppercase">Out of scope</p>
        <p className="mt-1">Billing. Partner self-signup.</p>
      </div>
      <div className="amber-seam-h" />
      <div className="bg-[#181512] px-4 py-4 text-[#f4f1ec]">
        <p className="font-mono text-[11px] text-[#f4f1ec]/50">PR 214</p>
        <p className="mt-1 font-[family-name:var(--font-display)] text-[22px] leading-tight font-medium tracking-[-0.03em]">Partner SSO through the existing IdP</p>
        <p className="mt-2 text-[12px] text-[#e9a35a]">Written by a coding agent</p>
        <p className="mt-1 text-[12px] text-[#f4f1ec]/65">From spec partner-portal-auth.md · 3 files · +38 −11</p>
        <div className="mt-3 border border-white/10 font-mono text-[11px] leading-relaxed">
          {leadDiff.map((line) => (
            <div key={`${line.kind}-${line.text}`} className={`flex px-2 ${line.kind === "file" ? "bg-white/[0.04] text-[#f4f1ec]/70" : line.kind === "add" ? "bg-[rgba(217,137,59,0.08)]" : "text-[#f4f1ec]/40 line-through"}`}>
              <span className="w-4 shrink-0 text-[#d9893b]">{line.kind === "add" ? "+" : line.kind === "del" ? "-" : ""}</span>
              <span className="min-w-0 whitespace-pre-wrap break-words">{line.text}</span>
            </div>
          ))}
        </div>
        <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-[#f4f1ec]/75">
          {checks.map((item) => (
            <li key={item}>✓ {item}</li>
          ))}
        </ul>
        <p className="mt-3 inline-block bg-[#d9893b] px-2.5 py-1.5 text-[12px] font-semibold text-[#14110f]">Approved by tech lead · ADR-014</p>
      </div>
    </div>
  );
}
