import { SITE_NAME } from "@/lib/site";

export function Logo({ tone = "ink" }: { tone?: "ink" | "paper" }) {
  const color = tone === "paper" ? "text-paper" : "text-ink";

  return (
    <span className={`inline-flex items-center gap-2.5 ${color}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 shrink-0">
        <rect
          x="1.75"
          y="1.75"
          width="28.5"
          height="28.5"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M18 19.5h12.25V31H19a1.5 1.5 0 0 1-1.5-1.5V19.5Z" fill="#9a3412" />
      </svg>
      <span className="font-serif text-[1.35rem] leading-none tracking-tight">{SITE_NAME}</span>
    </span>
  );
}
