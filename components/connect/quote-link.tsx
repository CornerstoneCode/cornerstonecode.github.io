"use client";

import { CtaLink } from "@/components/brief-link";
import { useConnectSelection } from "@/components/connect/connect-state";
import { contactPath, type ContactIntent } from "@/lib/quote";

export function QuoteLink({
  intent,
  children,
  tone = "amber",
  className = "",
}: {
  intent: ContactIntent;
  children: string;
  tone?: "amber" | "ink";
  className?: string;
}) {
  const { items } = useConnectSelection();
  const href = contactPath(
    items.map((item) => item.name),
    intent,
  );
  return (
    <CtaLink href={href} tone={tone} className={className}>
      {children}
    </CtaLink>
  );
}
