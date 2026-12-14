import Link from "next/link";
import { CONVERSATION_CTA } from "@/lib/site";

export function CtaLink({
  href,
  children,
  className = "",
  current = false,
  tone = "amber",
}: {
  href: string;
  children: string;
  className?: string;
  current?: boolean;
  tone?: "amber" | "ink" | "bronze";
}) {
  const toneClass = tone === "ink" ? "btn-ink" : tone === "bronze" ? "btn-bronze" : "btn-amber";
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={`${toneClass} inline-flex min-h-11 items-center justify-center px-5 text-center text-sm font-semibold ${className}`}
    >
      {children}
    </Link>
  );
}

export function BriefLink({
  className = "",
  current = false,
  tone = "amber",
  label = CONVERSATION_CTA,
}: {
  className?: string;
  current?: boolean;
  tone?: "amber" | "ink" | "bronze";
  label?: string;
}) {
  return (
    <CtaLink href="/contact" className={className} current={current} tone={tone}>
      {label}
    </CtaLink>
  );
}

export function TextLink({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: string;
  tone?: "dark" | "light";
}) {
  const color =
    tone === "light"
      ? "text-bone decoration-ash hover:decoration-amber"
      : "text-copy decoration-line hover:text-bronze hover:decoration-bronze";
  return (
    <Link href={href} className={`inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 ${color}`}>
      {children}
    </Link>
  );
}
