export function Mark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path
        d="M6 26.5V6.5h20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M6 26.5h8" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <rect x="18" y="18" width="8" height="8" fill="var(--color-accent)" />
    </svg>
  );
}

export function Wordmark({ tone = "text" }: { tone?: "text" | "ink" }) {
  const color = tone === "ink" ? "text-ink" : "text-text";

  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <Mark />
      <span className="text-[15px] font-medium tracking-[-0.03em]">CornerstoneCode</span>
    </span>
  );
}
