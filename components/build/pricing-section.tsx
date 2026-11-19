import Link from "next/link";
import { CtaLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { buildCostDrivers } from "@/lib/build";
import { FEE_CREDIT } from "@/lib/offers";

export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="scroll-mt-24 bg-amber text-ink">
      <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className="kicker">Pricing</p>
          <h2 id="pricing-heading" className="display mt-4 text-[clamp(2.2rem,4.5vw,4rem)]">
            How pricing works
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed">Competitive rates. Senior US-based developers. A free call, then a fixed written quote.</p>
          <div className="mt-8">
            <CtaLink href="/contact" tone="ink">
              Get a quote
            </CtaLink>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="text-xl font-medium tracking-tight">What drives the cost</h3>
          <ol className="mt-4 border-t border-ink/20">
            {buildCostDrivers.map((driver, index) => (
              <li key={driver} className="grid grid-cols-12 gap-3 border-b border-ink/20 py-3">
                <span className="kicker col-span-2 sm:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="col-span-10 text-base leading-relaxed sm:col-span-11">{driver}</span>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-base leading-relaxed">
            When the specification is not written yet, the first step is a Build Blueprint, about two weeks. {FEE_CREDIT}{" "}
            <Link
              href="/offers#build-blueprint"
              className="font-semibold underline underline-offset-4 transition-colors duration-200 hover:decoration-ink motion-reduce:transition-none"
            >
              Build Blueprint
            </Link>
          </p>
        </div>
      </Container>
    </section>
  );
}
