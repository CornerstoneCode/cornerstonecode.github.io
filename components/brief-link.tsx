import Link from "next/link";

export function BriefLink({
  className = "",
  current = false,
  tone = "amber",
}: {
  className?: string;
  current?: boolean;
  tone?: "amber" | "ink";
}) {
  const toneClass = tone === "ink" ? "btn-ink" : "btn-amber";
  return (
    <Link
      href="/contact"
      aria-current={current ? "page" : undefined}
      className={`${toneClass} inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold ${className}`}
    >
      Start a project
    </Link>
  );
}
