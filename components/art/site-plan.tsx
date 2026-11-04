export function SitePlan({ mode }: { mode: "ui" | "blueprint" }) {
  const blueprint = mode === "blueprint";
  const ink = blueprint ? "none" : "#1c1916";
  const yard = blueprint ? "none" : "#241f1b";
  const pier = blueprint ? "none" : "rgba(217,137,59,0.18)";
  const road = blueprint ? "none" : "#12100e";
  const line = blueprint ? "#e7c49a" : "rgba(244,241,236,0.55)";
  const amber = "#d9893b";
  const text = blueprint ? "#f4f1ec" : "rgba(244,241,236,0.72)";

  return (
    <svg viewBox="0 0 400 520" className="h-full w-full" role="img" aria-label="Site plan of the north yard">
      <rect width="400" height="520" fill={blueprint ? "#100e0c" : "#14110f"} />
      <g stroke={blueprint ? "rgba(217,137,59,0.16)" : "rgba(244,241,236,0.06)"} strokeWidth="0.6">
        {Array.from({ length: 10 }, (_, index) => (
          <line key={`v${index}`} x1={20 + index * 40} y1="16" x2={20 + index * 40} y2="500" />
        ))}
        {Array.from({ length: 13 }, (_, index) => (
          <line key={`h${index}`} x1="12" y1={16 + index * 40} x2="388" y2={16 + index * 40} />
        ))}
      </g>

      <rect x="28" y="36" width="168" height="120" fill={ink} stroke={line} strokeWidth="1.2" />
      <rect x="40" y="52" width="70" height="40" fill={blueprint ? "none" : "#2a241f"} stroke={line} strokeWidth="0.8" />
      <rect x="114" y="52" width="68" height="40" fill={blueprint ? "none" : "#2a241f"} stroke={line} strokeWidth="0.8" />
      <rect x="40" y="98" width="142" height="42" fill={blueprint ? "none" : "#2a241f"} stroke={line} strokeWidth="0.8" />
      <text x="46" y="50" fill={text} fontSize="10" fontFamily="ui-monospace, monospace">
        Unit B
      </text>

      <rect x="28" y="176" width="168" height="132" fill={yard} stroke={line} strokeWidth="1.1" />
      {Array.from({ length: 5 }, (_, index) => (
        <line key={`park${index}`} x1={40 + index * 28} y1="196" x2={40 + index * 28} y2="250" stroke={line} strokeWidth="0.7" />
      ))}
      <text x="36" y="192" fill={text} fontSize="10" fontFamily="ui-monospace, monospace">
        Yard
      </text>

      <rect x="214" y="36" width="158" height="272" fill={pier} stroke={amber} strokeWidth="1.3" />
      {Array.from({ length: 4 }, (_, index) => (
        <line key={`berth${index}`} x1="226" y1={70 + index * 52} x2="358" y2={70 + index * 52} stroke={amber} strokeWidth="0.7" strokeOpacity="0.7" />
      ))}
      <text x="224" y="56" fill={amber} fontSize="10" fontFamily="ui-monospace, monospace">
        Pier 4
      </text>

      <rect x="28" y="328" width="344" height="26" fill={road} stroke={line} strokeWidth="0.8" />
      <path d="M112 156 L112 196 L150 230 L214 230 L250 180" fill="none" stroke={amber} strokeWidth="1.6" strokeDasharray={blueprint ? "4 3" : "0"} />
      <path d="M150 230 L150 328" fill="none" stroke={line} strokeWidth="1.2" />
      <path d="M250 180 L300 120 L340 120" fill="none" stroke={amber} strokeWidth="1.3" />

      {[
        [112, 140, "N-14"],
        [250, 168, "N-06"],
        [320, 210, "N-09"],
        [80, 240, "N-03"],
      ].map(([x, y, name]) => (
        <g key={String(name)}>
          <circle cx={Number(x)} cy={Number(y)} r="5" fill={blueprint ? "none" : amber} stroke={amber} strokeWidth="1.2" />
          <text x={Number(x) + 8} y={Number(y) + 3} fill={text} fontSize="9" fontFamily="ui-monospace, monospace">
            {name}
          </text>
        </g>
      ))}

      <g stroke={blueprint ? "#e7c49a" : "rgba(244,241,236,0.45)"} fill={blueprint ? "#e7c49a" : "rgba(244,241,236,0.7)"} strokeWidth="0.8" fontSize="9" fontFamily="ui-monospace, monospace">
        <line x1="28" y1="168" x2="196" y2="168" />
        <line x1="28" y1="164" x2="28" y2="172" />
        <line x1="196" y1="164" x2="196" y2="172" />
        <text x="96" y="164" stroke="none">
          48 m
        </text>
        <line x1="202" y1="36" x2="202" y2="156" />
        <line x1="198" y1="36" x2="206" y2="36" />
        <line x1="198" y1="156" x2="206" y2="156" />
        <text x="206" y="100" stroke="none">
          32 m
        </text>
        <line x1="214" y1="360" x2="372" y2="360" />
        <line x1="214" y1="356" x2="214" y2="364" />
        <line x1="372" y1="356" x2="372" y2="364" />
        <text x="270" y="374" stroke="none">
          36 m
        </text>
      </g>

      {blueprint ? (
        <g fill="#f4f1ec" fontSize="9" fontFamily="ui-monospace, monospace">
          <line x1="150" y1="70" x2="188" y2="40" stroke="#e7c49a" />
          <text x="190" y="38">
            rooms: 3
          </text>
          <line x1="300" y1="160" x2="360" y2="140" stroke="#e7c49a" />
          <text x="300" y="136">
            crew N-09
          </text>
          <rect x="248" y="430" width="128" height="40" fill="#100e0c" stroke="#e7c49a" />
          <text x="254" y="446">
            NORTH YARD
          </text>
          <text x="254" y="460">
            SHEET 01 · 1:200
          </text>
        </g>
      ) : (
        <g fill="rgba(244,241,236,0.55)" fontSize="9" fontFamily="ui-monospace, monospace">
          <text x="248" y="460">
            NORTH YARD · 1:200
          </text>
        </g>
      )}
    </svg>
  );
}
