import Link from "next/link";
import { BuildVsBuy } from "@/components/build/build-vs-buy";
import { CornerstoneCanvas } from "@/components/build/cornerstone-canvas";
import { CornerstonePoster } from "@/components/build/cornerstone-poster";
import { HowWeBuild } from "@/components/build/how-we-build";
import { PricingSection } from "@/components/build/pricing-section";
import { StructureChapter } from "@/components/build/structure-chapter";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { BUILD_LINE, BUILD_VISUAL_TEXT, buildFaqs } from "@/lib/build";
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

      <section id="build-hero" className="on-ink relative overflow-hidden bg-ink text-bone" aria-labelledby="build-heading">
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] lg:block" aria-hidden="true">
          <div className="absolute inset-0 [mask-image:linear-gradient(90deg,transparent,black_16%)]">
            <CornerstonePoster />
            <CornerstoneCanvas />
          </div>
        </div>
        <Container className="relative z-10 grid items-center lg:min-h-svh lg:grid-cols-12">
          <div className="bg-ink py-28 lg:col-span-5 lg:py-24">
            <Breadcrumb items={crumbs} tone="light" />
            <p className="mt-8 font-mono text-[12px] tracking-[0.1em] text-bone/70 uppercase">01 / Build · Custom software</p>
            <h1 id="build-heading" className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.5rem,4.4vw,4.15rem)] leading-[0.94] font-medium tracking-[-0.04em] text-bone">
              Buy what everyone has.
              <br />
              Build what only you have.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone">{BUILD_LINE}</p>
            <div className="mt-10 flex flex-col items-start gap-4">
              <CtaLink href="/contact">Get a straight answer on build vs buy</CtaLink>
              <Link href="#structure" className="group inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-bone">
                See how we build
                <span className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
            <p className="mt-8 font-mono text-[12px] tracking-[0.1em] text-bone/60 uppercase">
              <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
              <span aria-hidden="true"> · </span>
              {LOCATION}
            </p>
          </div>
        </Container>
        <div className="px-5 pb-16 lg:hidden" aria-hidden="true">
          <div className="mx-auto max-w-md">
            <CornerstonePoster />
          </div>
        </div>
        <p className="sr-only">{BUILD_VISUAL_TEXT}</p>
      </section>

      <StructureChapter />
      <BuildVsBuy />
      <HowWeBuild />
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
            A straight answer.
          </h2>
          <div className="mt-8">
            <CtaLink href="/contact" tone="ink">
              Get a straight answer on build vs buy
            </CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
