export function HeroStill({ mode }: { mode: "system" | "compiler" }) {
  return (
    <div className="absolute inset-0 bg-ink">
      <svg
        className="absolute top-[14%] right-[5%] h-[72%] w-[min(52%,560px)] md:right-[7%] md:w-[46%]"
        viewBox="0 0 420 520"
        fill="none"
        aria-hidden="true"
      >
        {mode === "system" ? <SystemOutline /> : <CompilerCore />}
      </svg>
    </div>
  );
}

function SystemOutline() {
  return (
    <g stroke="#d9893b" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
      <rect x="16" y="18" width="388" height="484" rx="18" opacity="0.9" />
      <path d="M58 70v380" opacity="0.75" />
      <path d="M40 110h36M40 168h36M40 226h36M40 284h36M40 342h36" opacity="0.7" />
      <path d="M92 78h292" opacity="0.55" />
      <rect x="96" y="112" width="286" height="156" rx="10" opacity="0.8" />
      <path d="M118 150h150M118 176h110M118 202h190" opacity="0.45" />
      <rect x="96" y="292" width="132" height="168" rx="10" opacity="0.75" />
      <rect x="244" y="292" width="138" height="168" rx="10" opacity="0.75" />
      <path d="M300 190C340 230 320 270 312 360" opacity="0.95" />
    </g>
  );
}

function CompilerCore() {
  return (
    <g stroke="#d9893b" strokeWidth="1.15" strokeLinecap="round">
      <rect x="118" y="70" width="184" height="380" rx="8" opacity="0.9" />
      <path d="M210 70v380" opacity="0.35" />
      <path d="M118 160h184M118 250h184M118 340h184" opacity="0.45" />
      <path d="M150 120h120M150 400h80" opacity="0.3" />
    </g>
  );
}
