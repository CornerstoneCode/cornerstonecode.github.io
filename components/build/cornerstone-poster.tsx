export function CornerstonePoster() {
  return (
    <svg viewBox="0 0 720 640" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="stone-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a322c" />
          <stop offset="0.45" stopColor="#14110f" />
          <stop offset="1" stopColor="#2a241e" />
        </linearGradient>
        <radialGradient id="ground" cx="50%" cy="60%" r="45%">
          <stop offset="0" stopColor="#d9893b" stopOpacity="0.16" />
          <stop offset="1" stopColor="#d9893b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="430" cy="430" rx="220" ry="70" fill="url(#ground)" />
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 6 }, (_, col) => {
          const x = 250 + col * 52 - row * 18;
          const y = 150 + row * 36;
          const skip = row === 2 && col === 3;
          if (skip) return null;
          return (
            <rect
              key={`${row}-${col}`}
              x={x}
              y={y}
              width="34"
              height="16"
              rx="1"
              fill={`rgba(58,52,46,${0.85 - row * 0.12})`}
            />
          );
        }),
      )}
      <path d="M470 360h150v18H470z" fill="#2a261f" />
      <path d="M602 250h16v128h-16z" fill="#322c26" />
      <path d="M500 292l78-28 36 22-78 30z" fill="url(#stone-face)" stroke="#e7a15a" strokeWidth="1.4" />
      <path d="M500 292v46l78 30v-46z" fill="#1a1613" stroke="#d9893b" strokeWidth="1" />
      <path d="M578 264l36 22v46l-36-22z" fill="#0e0c0b" stroke="#d9893b" strokeWidth="1" />
    </svg>
  );
}
