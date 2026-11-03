import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { ConnectState } from "@/components/connect/connect-state";
import { PricingSection } from "@/components/connect/pricing-section";
import { ProblemSections } from "@/components/connect/problem-sections";
import { QuoteLink } from "@/components/connect/quote-link";
import { StickyQuote } from "@/components/connect/sticky-quote";
import { SystemCatalog } from "@/components/connect/system-catalog";
import { SystemPicker } from "@/components/connect/system-picker";
import { TrustSection } from "@/components/connect/trust-section";
import { Container } from "@/components/container";
import { EngagementPath } from "@/components/engagement-path";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { connectFaqs, CONNECT_DEFINITION, CONNECT_H1, CONNECT_SUBHEAD } from "@/lib/connect";
import { connectJsonLd } from "@/lib/json-ld";
import { getOffer } from "@/lib/offers";
import { catalogCount } from "@/lib/systems";
import { CONTENT_UPDATED, formatContentDate, LOCATION } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Connect", path: "/connect" },
];

export function ConnectPage() {
  const offer = getOffer("integration-audit");
  const updated = formatContentDate();

  return (
    <ConnectState>
      <style>{`@media (max-width: 767px) { body { padding-bottom: 5.75rem; } }`}</style>
      <JsonLd data={connectJsonLd(connectFaqs, offer)} />

      <section className="on-ink bg-ink text-bone" aria-labelledby="connect-heading">
        <Container className="pb-14 pt-28 lg:pb-20 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/70">02 — Connect</p>
          <h1 id="connect-heading" className="display mt-4 max-w-4xl text-[clamp(2.5rem,6vw,5.25rem)]">
            {CONNECT_H1}
          </h1>
          <p className="mt-6 max-w-3xl border-l-2 border-amber pl-4 text-lg leading-relaxed text-bone/95">{CONNECT_DEFINITION}</p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/90">{CONNECT_SUBHEAD}</p>
          <p className="kicker mt-6 text-bone/70">
            <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
            <span aria-hidden="true"> · </span>
            {LOCATION} · Nationwide and remote
          </p>
        </Container>
      </section>

      <section className="bg-bone" aria-label="Choose the systems you run">
        <Container className="py-12 lg:py-16">
          <SystemPicker />
        </Container>
      </section>

      <ProblemSections />

      <section id="systems" aria-labelledby="catalog-heading" className="scroll-mt-24 border-t border-stone bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">Examples</p>
          <h2 id="catalog-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Which systems show up most often?
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            {catalogCount()} products US companies run that publish an API, plus two databases. They are examples. Selecting one adds it to the quote. Not seeing yours does not mean we cannot connect it.
          </p>
          <div className="mt-10">
            <SystemCatalog />
          </div>
        </Container>
      </section>

      <section aria-labelledby="missing-heading" className="on-ink bg-ink text-bone">
        <Container className="py-16 lg:py-24">
          <h2 id="missing-heading" className="display max-w-3xl text-[clamp(2.2rem,4.5vw,4.25rem)]">
            Don&apos;t see yours?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/90">
            If it has an API, a database, or a file export, we can connect it.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <QuoteLink intent="quote">Get a quote</QuoteLink>
            <Link href="#what-do-you-run" className="inline-flex min-h-11 items-center text-sm font-semibold text-bone underline decoration-bone/40 underline-offset-4 hover:decoration-amber">
              Add it in the picker
            </Link>
          </div>
        </Container>
      </section>

      <PricingSection />
      <TrustSection />
      <EngagementPath />

      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-body">Connect</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Questions buyers ask before an integration
            </h2>
            <p className="mt-5 text-base leading-relaxed text-body">
              <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
            </p>
            <nav aria-label="Related practices" className="mt-8">
              <p className="kicker text-body">Related</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                <li>
                  <Link href="/ai" className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                    AI
                  </Link>
                </li>
                <li>
                  <Link href="/modernize" className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                    Modernize
                  </Link>
                </li>
                <li>
                  <Link href="/offers" className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                    All starter offers
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={connectFaqs} />
          </div>
        </Container>
      </section>

      <section className="bg-amber text-ink" aria-labelledby="close-heading">
        <Container className="py-16 lg:py-24">
          <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Bring the systems that do not share a record.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Thirty minutes with Mike. If a fixed-scope first step is the right move, you will leave the call knowing which one.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <QuoteLink intent="quote" tone="ink">
              Get a quote
            </QuoteLink>
            <QuoteLink intent="call" tone="ink">
              Book a 30-minute call
            </QuoteLink>
          </div>
        </Container>
      </section>

      <StickyQuote />
    </ConnectState>
  );
}
