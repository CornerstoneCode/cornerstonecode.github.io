import Link from "next/link";
import { Container } from "@/components/container";
import { QuoteLink } from "@/components/connect/quote-link";
import { costDrivers } from "@/lib/connect";
import { FEE_CREDIT } from "@/lib/offers";

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 bg-amber text-ink">
      <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className="kicker">Pricing</p>
          <h2 id="pricing-heading" className="display mt-4 text-[clamp(2.2rem,4.5vw,4rem)]">
            How does pricing work?
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            No number on this page. A free 30-minute call, then a fixed written quote for a defined scope. Rates are competitive, well below typical agency pricing.
          </p>
          <p className="mt-4 max-w-md text-base leading-relaxed">
            Software license fees are separate. You pay the vendor for the product. The quote is the integration work.
          </p>
          <div className="mt-8">
            <QuoteLink intent="quote" tone="ink">
              Get a quote
            </QuoteLink>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-xl font-medium tracking-tight">What drives the cost</h3>
          <ol className="mt-4 border-t border-ink/20">
            {costDrivers.map((driver, index) => (
              <li key={driver} className="grid grid-cols-12 gap-3 border-b border-ink/20 py-3">
                <span className="kicker col-span-2 sm:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="col-span-10 text-base leading-relaxed sm:col-span-11">{driver}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-base leading-relaxed">
            When the map is unclear, the named first step is an Integration Audit: two weeks, fixed scope. {FEE_CREDIT}{" "}
            <Link href="/offers#integration-audit" className="font-semibold underline underline-offset-4">
              See the Integration Audit
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
