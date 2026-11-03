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
    <g>
      <defs>
        <linearGradient id="core-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a241e" />
          <stop offset="0.45" stopColor="#0e0c0b" />
          <stop offset="1" stopColor="#3a3028" />
        </linearGradient>
        <filter id="core-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect x="128" y="78" width="164" height="360" rx="28" fill="url(#core-face)" stroke="#e7a15a" strokeWidth="1.4" filter="url(#core-glow)" />
      <path d="M210 96v324" stroke="#d9893b" strokeWidth="0.8" opacity="0.55" />
    </g>
  );
}
