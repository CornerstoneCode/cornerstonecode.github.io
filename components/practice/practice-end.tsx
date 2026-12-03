import Link from "next/link";
import { CtaLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import type { Faq } from "@/lib/faqs";
import { CONTENT_UPDATED, formatContentDate } from "@/lib/site";

export function PracticeFaq({
  name,
  faqs,
  related,
}: {
  name: string;
  faqs: readonly Faq[];
  related: readonly { href: string; label: string }[];
}) {
  const updated = formatContentDate();
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-t border-stone bg-bone">
      <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-4">
          <p className="kicker text-body">{name}</p>
          <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
            Questions
          </h2>
          <p className="mt-5 text-base leading-relaxed text-body">
            <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
          </p>
          <nav aria-label="Related practices" className="mt-8">
            <p className="kicker text-body">Related</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {related.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="col-span-12 lg:col-span-8">
          <FaqList items={faqs} headings />
        </div>
      </Container>
    </section>
  );
}

export function AmberClose({ title, cta }: { title: string; cta: string }) {
  return (
    <section className="bg-amber text-ink" aria-labelledby="close-heading">
      <Container className="py-16 lg:py-24">
        <h2 id="close-heading" className="display max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
          {title}
        </h2>
        <div className="mt-8">
          <CtaLink href="/contact" tone="ink">
            {cta}
          </CtaLink>
        </div>
      </Container>
    </section>
  );
}
