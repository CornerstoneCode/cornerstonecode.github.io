import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaLink, TextLink } from "@/components/brief-link";
import { EverydayProblems } from "@/components/connect/everyday-problems";
import { HubDiagram } from "@/components/connect/hub-diagram";
import { PricingSection } from "@/components/connect/pricing-section";
import { ProblemSections } from "@/components/connect/problem-sections";
import { TrustSection } from "@/components/connect/trust-section";
import { WorksWith } from "@/components/connect/works-with";
import { Container } from "@/components/container";
import { EngagementPath } from "@/components/engagement-path";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { connectFaqs, CONNECT_DEFINITION, CONNECT_H1, CONNECT_SUBHEAD } from "@/lib/connect";
import { connectJsonLd } from "@/lib/json-ld";
import { getOffer } from "@/lib/offers";
import { CONTENT_UPDATED, formatContentDate, LOCATION } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Connect", path: "/connect" },
];

export function ConnectPage() {
  const offer = getOffer("integration-audit");
  const updated = formatContentDate();

  return (
    <>
      <JsonLd data={connectJsonLd(connectFaqs, offer)} />

      <section className="on-ink bg-ink text-bone" aria-labelledby="connect-heading">
        <Container className="grid items-center gap-12 pb-16 pt-28 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-32">
          <div className="lg:col-span-6">
            <Breadcrumb items={crumbs} tone="light" />
            <p className="kicker mt-8 text-bone/70">02 — Connect</p>
            <h1 id="connect-heading" className="display mt-4 text-[clamp(2.5rem,5.2vw,4.75rem)]">
              {CONNECT_H1}
            </h1>
            <p className="mt-6 max-w-xl border-l-2 border-amber pl-4 text-lg leading-relaxed text-bone/95">{CONNECT_DEFINITION}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/85">{CONNECT_SUBHEAD}</p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CtaLink href="/contact">Get a quote</CtaLink>
              <TextLink href="#how-we-work" tone="light">
                How it works
              </TextLink>
            </div>
            <p className="kicker mt-8 text-bone/70">
              <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
              <span aria-hidden="true"> · </span>
              {LOCATION} · Nationwide and remote
            </p>
          </div>
          <div className="lg:col-span-6">
            <HubDiagram />
          </div>
        </Container>
      </section>

      <EverydayProblems />
      <ProblemSections />
      <EngagementPath />
      <PricingSection />
      <TrustSection />
      <WorksWith />

      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 border-t border-stone bg-bone">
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
