import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "border border-ink/15 bg-raised text-ink hover:border-ink/35",
  inverse: "bg-paper text-ink hover:bg-white",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  current = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
  current?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2.5 text-center text-sm font-semibold tracking-wide transition-colors ${variants[variant]} ${current ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : ""} ${className}`}
    >
      {children}
    </Link>
  );
}
