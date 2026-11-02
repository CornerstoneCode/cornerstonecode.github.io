import Link from "next/link";

export function BriefLink({
  className = "",
  current = false,
}: {
  className?: string;
  current?: boolean;
}) {
  return (
    <Link
      href="/contact"
      aria-current={current ? "page" : undefined}
      className={`btn-accent inline-flex min-h-11 items-center justify-center px-4 text-sm font-medium ${className}`}
    >
      Start a brief
    </Link>
  );
}
