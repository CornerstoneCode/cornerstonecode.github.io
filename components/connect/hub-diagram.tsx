const spokes = [
  { x1: 200, y1: 78, x2: 200, y2: 164 },
  { x1: 308, y1: 118, x2: 230, y2: 176 },
  { x1: 92, y1: 118, x2: 170, y2: 176 },
  { x1: 132, y1: 286, x2: 178, y2: 230 },
  { x1: 268, y1: 286, x2: 222, y2: 230 },
] as const;

const labels = [
  { name: "Sales", x: 50, y: 11 },
  { name: "Accounting", x: 84, y: 22 },
  { name: "Operations", x: 16, y: 22 },
  { name: "Warehouse", note: "Field", x: 26, y: 84 },
  { name: "Database", x: 74, y: 84 },
] as const;

export function HubDiagram() {
  return (
    <figure className="mx-auto w-full max-w-[440px]">
      <div className="relative aspect-square">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {spokes.map((spoke) => (
            <line key={`${spoke.x1}-${spoke.y1}`} className="flow-line" x1={spoke.x1} y1={spoke.y1} x2={spoke.x2} y2={spoke.y2} stroke="#D9893B" strokeWidth="1.25" />
          ))}
          <circle className="hub-ring" cx="200" cy="200" r="46" fill="none" stroke="#D9893B" strokeWidth="1" />
          <circle cx="200" cy="200" r="32" fill="#14110F" stroke="#D9893B" strokeWidth="1.25" />
          <text x="200" y="205" textAnchor="middle" fill="#F4F1EC" fontSize="13" fontFamily="Instrument Sans, ui-sans-serif, system-ui, sans-serif">
            Hub
          </text>
        </svg>
        <ul className="pointer-events-none absolute inset-0" aria-hidden="true">
          {labels.map((label) => (
            <li key={label.name} className="absolute text-center" style={{ left: `${label.x}%`, top: `${label.y}%`, transform: "translate(-50%, -50%)" }}>
              <span className="block text-sm font-medium tracking-wide text-bone">{label.name}</span>
              {"note" in label ? <span className="mt-0.5 block text-xs tracking-wide text-bone/60">{label.note}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mx-auto mt-3 max-w-sm text-center text-sm leading-relaxed text-bone/70">
        Sales, accounting, operations, warehouse and field, and a database. Data moves through one hub.
      </figcaption>
    </figure>
  );
}
