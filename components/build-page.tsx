import Link from "next/link";
import { Capabilities } from "@/components/build/capabilities";
import { BuiltSection } from "@/components/build/built-section";
import { HeroVisual } from "@/components/build/hero-visual";
import { PricingSection } from "@/components/build/pricing-section";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { EngagementPath } from "@/components/engagement-path";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { BUILD_DEFINITION, BUILD_H1, buildFaqs } from "@/lib/build";
import { buildJsonLd } from "@/lib/json-ld";
import { getOffer } from "@/lib/offers";
import { CONTENT_UPDATED, formatContentDate, LOCATION } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Build", path: "/build" },
];

export function BuildPage() {
  const offer = getOffer("build-blueprint");
  const updated = formatContentDate();

  return (
    <>
      <JsonLd data={buildJsonLd(buildFaqs, offer)} />

      <section className="on-ink relative overflow-hidden bg-ink text-bone" aria-labelledby="build-heading">
        <Container className="relative z-20 pt-28 pb-8 lg:flex lg:min-h-[92svh] lg:items-center lg:py-24">
          <div className="max-w-xl lg:max-w-[30rem]">
            <Breadcrumb items={crumbs} tone="light" />
            <p className="kicker mt-8 text-bone/80">01 — Build</p>
            <h1 id="build-heading" className="display mt-4 text-[clamp(2.5rem,5vw,4.5rem)]">
              {BUILD_H1}
            </h1>
            <p className="mt-8 max-w-xl border-l border-amber pl-4 text-lg leading-relaxed text-bone/95">{BUILD_DEFINITION}</p>
            <p className="kicker mt-8 text-bone/80">Senior US-based developers · Competitive rates</p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CtaLink href="/contact">Get a quote</CtaLink>
              <TextLink href="#how-we-work" tone="light">
                How it works
              </TextLink>
            </div>
            <p className="kicker mt-8 text-bone/80">
              <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
              <span aria-hidden="true"> · </span>
              {LOCATION} · Nationwide and remote
            </p>
          </div>
        </Container>
        <div className="relative z-10 h-[68svh] min-h-[440px] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:min-h-0 lg:w-[46%]">
          <HeroVisual />
        </div>
      </section>

      <Capabilities />
      <EngagementPath />
      <BuiltSection />
      <PricingSection />

      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-t border-stone bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-body">Build</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Questions
            </h2>
            <p className="mt-5 text-base leading-relaxed text-body">
              <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
            </p>
            <nav aria-label="Related practices" className="mt-8">
              <p className="kicker text-body">Related</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                <li>
                  <Link href="/connect" className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                    Connect
                  </Link>
                </li>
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
            <FaqList items={buildFaqs} headings />
          </div>
        </Container>
      </section>

      <section className="bg-amber text-ink" aria-labelledby="close-heading">
        <Container className="py-16 lg:py-24">
          <h2 id="close-heading" className="display max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Get a quote.
          </h2>
          <div className="mt-8">
            <CtaLink href="/contact" tone="ink">
              Get a quote
            </CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
