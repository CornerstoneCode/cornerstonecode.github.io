export function SitePlan({ mode }: { mode: "ui" | "blueprint" }) {
  const blueprint = mode === "blueprint";
  const stroke = blueprint ? "#e7c49a" : "#d9893b";
  const faint = blueprint ? "rgba(244,241,236,0.55)" : "rgba(244,241,236,0.28)";
  const fill = blueprint ? "transparent" : "#221e1b";
  const fillSoft = blueprint ? "transparent" : "#1a1714";
  const active = blueprint ? "transparent" : "rgba(217,137,59,0.16)";

  return (
    <svg viewBox="0 0 400 520" className="h-full w-full" role="img" aria-label="Site plan of the north yard">
      {blueprint ? (
        <g stroke="rgba(217,137,59,0.18)" strokeWidth="0.6">
          {Array.from({ length: 9 }, (_, index) => (
            <line key={`v${index}`} x1={40 + index * 40} y1="36" x2={40 + index * 40} y2="470" />
          ))}
          {Array.from({ length: 11 }, (_, index) => (
            <line key={`h${index}`} x1="28" y1={36 + index * 40} x2="372" y2={36 + index * 40} />
          ))}
        </g>
      ) : null}
      <rect x="36" y="48" width="210" height="150" fill={fill} stroke={stroke} strokeWidth={blueprint ? 1.25 : 1} />
      <rect x="36" y="214" width="210" height="150" fill={fillSoft} stroke={faint} strokeWidth="1" />
      <rect x="262" y="72" width="108" height="292" fill={active} stroke={stroke} strokeWidth={blueprint ? 1.4 : 1.25} />
      <rect x="36" y="388" width="334" height="28" fill={blueprint ? "transparent" : "#14110f"} stroke={faint} strokeWidth="1" />
      <text x="48" y="78" fill={faint} fontSize="11" fontFamily="ui-monospace, monospace">
        Unit B
      </text>
      <text x="48" y="244" fill={faint} fontSize="11" fontFamily="ui-monospace, monospace">
        Yard
      </text>
      <text x="274" y="98" fill={stroke} fontSize="11" fontFamily="ui-monospace, monospace">
        Pier 4
      </text>
      <circle cx="168" cy="300" r={blueprint ? 4 : 5} fill={blueprint ? "none" : "#d9893b"} stroke="#d9893b" strokeWidth="1.4" />
      <circle cx="300" cy="210" r={blueprint ? 4 : 5} fill={blueprint ? "none" : "#f4f1ec"} stroke="#f4f1ec" strokeWidth="1.2" />
      <circle cx="120" cy="120" r="3.5" fill="none" stroke={faint} strokeWidth="1" />
      {blueprint ? (
        <g stroke="#e7c49a" fill="#e7c49a" strokeWidth="1" fontFamily="ui-monospace, monospace" fontSize="11">
          <line x1="36" y1="28" x2="246" y2="28" />
          <line x1="36" y1="22" x2="36" y2="34" />
          <line x1="246" y1="22" x2="246" y2="34" />
          <text x="112" y="22" stroke="none">
            48 m
          </text>
          <line x1="18" y1="48" x2="18" y2="198" />
          <line x1="12" y1="48" x2="24" y2="48" />
          <line x1="12" y1="198" x2="24" y2="198" />
          <text x="22" y="128" stroke="none" transform="rotate(-90 22 128)">
            32 m
          </text>
          <text x="262" y="58" stroke="none">
            zone 04
          </text>
        </g>
      ) : null}
    </svg>
  );
}
