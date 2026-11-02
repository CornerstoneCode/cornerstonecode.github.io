import type { Faq } from "@/lib/faqs";

export function FaqList({ items }: { items: readonly Faq[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base text-text [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span aria-hidden="true" className="meta shrink-0 text-muted group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-base leading-relaxed text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
