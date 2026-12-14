const marks = ["01", "02", "03", "04", "05", "06", "07"] as const;

export function PlumbLine() {
  return (
    <div className="plumb" aria-hidden="true">
      <div className="plumb-line" />
      <ol>
        {marks.map((mark) => (
          <li key={mark}>
            <span className="plumb-dot" />
            <span className="plumb-num">{mark}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
