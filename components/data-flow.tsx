const nodes = [
  { name: "QuickBooks", short: "QB", x: 70, y: 54 },
  { name: "Shopify", short: "Sh", x: 210, y: 28 },
  { name: "HubSpot", short: "Hu", x: 390, y: 36 },
  { name: "Stripe", short: "St", x: 530, y: 78 },
  { name: "Salesforce", short: "Sa", x: 300, y: 168 },
] as const;

const center = { x: 300, y: 108 };

export function DataFlow() {
  return (
    <figure className="mt-10">
      <svg viewBox="0 0 600 220" role="img" className="h-auto w-full" aria-labelledby="flow-title flow-desc">
        <title id="flow-title">Records moving between five systems</title>
        <desc id="flow-desc">
          Neutral marks for QuickBooks, Shopify, HubSpot, Stripe, and Salesforce, each connected to one shared record. The marks are not vendor logos.
        </desc>
        {nodes.map((node) => (
          <line
            key={node.name}
            className="flow-line"
            x1={node.x}
            y1={node.y}
            x2={center.x}
            y2={center.y}
            stroke="#D9893B"
            strokeWidth="1.25"
          />
        ))}
        <circle cx={center.x} cy={center.y} r="36" fill="#14110F" stroke="#D9893B" strokeWidth="1.5" />
        <text x={center.x} y={center.y - 2} textAnchor="middle" fill="#F4F1EC" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
          One
        </text>
        <text x={center.x} y={center.y + 12} textAnchor="middle" fill="#F4F1EC" fontSize="11" fontFamily="ui-sans-serif, system-ui, sans-serif">
          record
        </text>
        {nodes.map((node) => (
          <g key={node.name}>
            <rect x={node.x - 22} y={node.y - 16} width="44" height="32" fill="#F4F1EC" />
            <text x={node.x} y={node.y + 5} textAnchor="middle" fill="#14110F" fontSize="13" fontFamily="ui-sans-serif, system-ui, sans-serif">
              {node.short}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-bone/75">
        {nodes.map((node) => (
          <span key={node.name}>
            <span className="text-bone">{node.short}</span> {node.name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
