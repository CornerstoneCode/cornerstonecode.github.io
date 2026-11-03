"use client";

import { useConnectSelection } from "@/components/connect/connect-state";
import { QuoteLink } from "@/components/connect/quote-link";

export function StickyQuote() {
  const { items } = useConnectSelection();
  const label = items.length === 0 ? "Tell us what you run" : items.length === 1 ? "1 system selected" : `${items.length} systems selected`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-bone/20 bg-ink/95 text-bone backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-3 px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <p className="text-sm">{label}</p>
        <QuoteLink intent="quote">Get a quote</QuoteLink>
      </div>
    </div>
  );
}
