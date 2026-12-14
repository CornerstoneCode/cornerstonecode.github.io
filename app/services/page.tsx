import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { ClosingCta } from "@/components/closing-cta";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { OfferSummary } from "@/components/offer-card";
import { PracticeValue } from "@/components/practice-value";
import { serviceFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { offers } from "@/lib/offers";
import { pillars } from "@/lib/services";
import { pillarCode, pillarPath } from "@/lib/slugs";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Five ways we work with companies, each starting with a small, fixed first step: build, connect, modernize, lead, and AI.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true, offers, faqs: serviceFaqs })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Services</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">Five ways we work with companies.</h1>
          <p className="mt-5 max-w-[62ch] text-[clamp(1.125rem,1.4vw,1.375rem)] leading-relaxed text-pretty text-mist">
            Each starts with a small, fixed first step.
          </p>
        </Container>
      </section>

      <section id="first-steps" aria-labelledby="offers-heading" className="scroll-mt-24 bg-bone">
        <Container className="py-12 lg:py-16">
          <p className="kicker">First steps</p>
          <h2 id="offers-heading" className="display mt-4 max-w-3xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            Named first steps
          </h2>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-body">
            Six named scopes. Each has a length and a written outcome. The quote depends on the systems and the work. If you
            continue within 60 days, that fee is credited toward the next phase.
          </p>
          <ol className="mt-8 border-t border-line">
            {offers.map((offer, index) => (
              <li key={offer.slug}>
                <OfferSummary offer={offer} index={index} />
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <Link href="/offers" className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline underline-offset-4 decoration-line hover:text-bronze hover:decoration-bronze">
              All starter offers
            </Link>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-label="Practices">
        <Container className="py-8 lg:py-12">
          <ol className="border-t border-line">
            {pillars.map((pillar) => (
              <li key={pillar.slug} className="border-b border-line">
                <Link href={pillarPath(pillar.slug)} className="group grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-10">
                  <span className="kicker lg:col-span-2">
                    {pillarCode(pillar.slug)} {pillar.name}
                  </span>
                  <span className="display text-[clamp(1.8rem,3vw,2.7rem)] text-balance group-hover:underline group-hover:decoration-bronze group-hover:underline-offset-8 lg:col-span-10">
                    {pillar.heroLine}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <PracticeValue />

      <section aria-labelledby="faq-heading" className="border-t border-line bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-12 lg:py-16">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={serviceFaqs} />
          </div>
        </Container>
      </section>

      <ClosingCta title="If you're weighing a project, we're glad to talk it through." />
    </>
  );
}
