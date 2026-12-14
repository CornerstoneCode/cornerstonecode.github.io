import type { Faq } from "@/lib/faqs";

export function FaqList({ items, headings = false }: { items: readonly Faq[]; headings?: boolean }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.question} className="group border-b border-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base text-copy [&::-webkit-details-marker]:hidden">
            {headings ? <h3 className="text-base font-medium leading-snug tracking-tight">{item.question}</h3> : <span>{item.question}</span>}
            <span aria-hidden="true" className="kicker kicker-quiet shrink-0 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-5 text-base leading-relaxed text-body">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
