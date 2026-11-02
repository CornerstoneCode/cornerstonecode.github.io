const paths = {
  build: "M92 84 L230 202",
  connect: "M468 84 L330 202",
  modernize: "M92 396 L230 278",
  lead: "M468 396 L330 278",
} as const;

export function SystemMap() {
  return (
    <div className="schema-grid border border-line">
      <p className="sr-only">
        System map. Build, Connect, Modernize, and Lead each link to a central AI core. The
        selected audience highlights one path.
      </p>
      <svg viewBox="0 0 560 480" role="img" aria-hidden="true" className="h-auto w-full font-sans">
        {(Object.keys(paths) as Array<keyof typeof paths>).map((key) => (
          <path
            key={key}
            className={`map-path map-path-${key}`}
            pathLength={1}
            d={paths[key]}
          />
        ))}
        {(Object.entries(paths) as Array<[keyof typeof paths, string]>).map(([key, d]) => (
          <circle key={key} r="3.25" className={`pulse pulse-${key}`}>
            <animateMotion dur="3.4s" repeatCount="indefinite" path={d} />
          </circle>
        ))}
        <Node id="build" x={8} y={8} code="01" label="Build" />
        <Node id="connect" x={384} y={8} code="02" label="Connect" />
        <Node id="modernize" x={8} y={396} code="03" label="Modernize" />
        <Node id="lead" x={384} y={396} code="04" label="Lead" />
        <g className="node">
          <rect x="196" y="202" width="168" height="76" />
          <rect x="204" y="210" width="8" height="8" className="key" />
          <text x="220" y="232" className="meta" style={{ fontSize: 11 }}>
            Core
          </text>
          <text x="220" y="258" style={{ fontSize: 22, letterSpacing: "-0.04em" }}>
            AI
          </text>
        </g>
      </svg>
    </div>
  );
}

function Node({
  id,
  x,
  y,
  code,
  label,
}: {
  id: string;
  x: number;
  y: number;
  code: string;
  label: string;
}) {
  return (
    <g className={`node node-${id}`}>
      <rect x={x} y={y} width="168" height="76" />
      <text x={x + 16} y={y + 30} style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>
        {code}
      </text>
      <text x={x + 16} y={y + 54} style={{ fontSize: 20, letterSpacing: "-0.04em" }}>
        {label}
      </text>
    </g>
  );
}
