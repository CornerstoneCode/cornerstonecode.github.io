import type { ServiceSlug } from "@/lib/services";

const captions: Record<ServiceSlug, string> = {
  build: "Application wireframe",
  connect: "Integration graph",
  modernize: "Legacy to current",
  lead: "Architecture review",
};

export function Schematic({ slug }: { slug: ServiceSlug }) {
  return (
    <figure>
      <div className="border border-line bg-ink">
        {slug === "build" ? <BuildDiagram /> : null}
        {slug === "connect" ? <ConnectDiagram /> : null}
        {slug === "modernize" ? <ModernizeDiagram /> : null}
        {slug === "lead" ? <LeadDiagram /> : null}
      </div>
      <figcaption className="meta mt-3">{captions[slug]}</figcaption>
    </figure>
  );
}

function BuildDiagram() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" className="h-auto w-full">
      <rect x="28" y="24" width="424" height="252" className="diagram-stroke" />
      <path className="trace" pathLength={1} d="M28 24 H452 V276 H28 Z" />
      <path d="M28 72 H452" className="diagram-stroke" fill="none" />
      <rect x="44" y="92" width="96" height="164" className="diagram-stroke" />
      <rect x="156" y="92" width="140" height="70" className="diagram-stroke" />
      <rect x="312" y="92" width="124" height="70" className="diagram-stroke" />
      <rect x="156" y="178" width="280" height="78" className="diagram-stroke" />
      <text x="44" y="52" fill="var(--color-muted)" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
        APP
      </text>
    </svg>
  );
}

function ConnectDiagram() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" className="h-auto w-full font-mono">
      <path d="M118 78 H210 V128" fill="none" stroke="var(--color-line)" />
      <path d="M362 78 H270 V128" fill="none" stroke="var(--color-line)" />
      <path d="M240 164 V196" fill="none" stroke="var(--color-line)" />
      <path d="M118 232 H200 V196 H280 V232 H362" fill="none" stroke="var(--color-line)" />
      <path className="trace" pathLength={1} d="M118 78 H362 M240 128 V268" />
      <Box x={48} y={40} label="CRM" />
      <Box x={292} y={40} label="ERP" />
      <Box x={170} y={128} label="API" />
      <Box x={48} y={214} label="MCP" />
      <Box x={292} y={214} label="Agent" />
    </svg>
  );
}

function ModernizeDiagram() {
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" className="h-auto w-full">
      <rect x="24" y="36" width="180" height="200" className="diagram-stroke" />
      <rect x="276" y="36" width="180" height="200" className="diagram-stroke" />
      <path className="trace" pathLength={1} d="M214 136 H266" />
      <path d="M254 128 L266 136 L254 144" fill="none" stroke="var(--color-accent)" />
      <path
        d="M40 72 H188 M40 96 H160 M40 120 H176 M40 148 H140 M40 176 H188 M40 200 H120"
        fill="none"
        stroke="var(--color-line)"
      />
      <rect x="292" y="64" width="148" height="28" className="diagram-stroke" />
      <rect x="292" y="104" width="148" height="48" className="diagram-stroke" />
      <rect x="292" y="164" width="100" height="28" className="diagram-stroke" />
      <text x="24" y="24" fill="var(--color-muted)" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
        LEGACY
      </text>
      <text x="276" y="24" fill="var(--color-muted)" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
        CURRENT
      </text>
      <text x="276" y="268" fill="var(--color-muted)" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
        HOSTED · MAINTAINED
      </text>
    </svg>
  );
}

function LeadDiagram() {
  const rows = ["Architecture", "Boundary", "Guardrails", "Pilot to production"];
  return (
    <svg viewBox="0 0 480 300" aria-hidden="true" className="h-auto w-full">
      <rect x="64" y="24" width="352" height="252" className="diagram-stroke" />
      <path className="trace" pathLength={1} d="M64 24 H416 V276 H64 Z" />
      <text x="84" y="56" fill="var(--color-text)" style={{ fontSize: 18, letterSpacing: "-0.03em" }}>
        Review
      </text>
      <path d="M84 72 H396" stroke="var(--color-line)" />
      {rows.map((row, index) => {
        const y = 104 + index * 36;
        return (
          <g key={row}>
            <rect x="84" y={y - 12} width="10" height="10" fill="none" stroke="var(--color-line)" />
            <text x="108" y={y} fill="var(--color-text)" style={{ fontSize: 14 }}>
              {row}
            </text>
            <path d={`M280 ${y - 4} H396`} stroke="var(--color-line)" />
          </g>
        );
      })}
    </svg>
  );
}

function Box({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <rect x={x} y={y} width="140" height="36" className="diagram-stroke" />
      <text
        x={x + 70}
        y={y + 23}
        textAnchor="middle"
        fill="var(--color-text)"
        style={{ fontFamily: "var(--font-mono)", fontSize: 12 }}
      >
        {label}
      </text>
    </g>
  );
}
