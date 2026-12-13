import Image from "next/image";
import Link from "next/link";
import { BriefForm } from "@/components/brief-form";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { BriefLink, CtaLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { EngagementPath } from "@/components/engagement-path";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { OfferSummary } from "@/components/offer-card";
import { PracticeValue } from "@/components/practice-value";
import { SmallBusinessTeaser } from "@/components/small-business";
import { homeFaqs } from "@/lib/faqs";
import { homeJsonLd } from "@/lib/json-ld";
import { clips, cornerstoneStill } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { offers } from "@/lib/offers";
import { tilePillars } from "@/lib/services";
import { pillarCode, pillarPath, type PillarSlug } from "@/lib/slugs";
import { HERO_HEADLINE, HERO_SUBHEAD, HERO_SUBLINE, LOCATION, SITE_DESCRIPTION } from "@/lib/site";

const pillarClips: Record<Exclude<PillarSlug, "ai">, (typeof clips)[Exclude<PillarSlug, "ai">]> = {
  build: clips.build,
  connect: clips.connect,
  modernize: clips.modernize,
  lead: clips.lead,
};

export const metadata = pageMetadata({
  title: HERO_SUBHEAD,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd(homeFaqs, offers)} />

      <section className="on-ink relative h-svh min-h-[640px] overflow-x-clip text-bone" aria-labelledby="hero-heading">
        <MediaLoop clip={clips.hero} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="grid min-w-0 items-end gap-y-8 pb-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-20">
            <div className="min-w-0 lg:col-span-7">
              <h1 id="hero-heading" className="display rise max-w-full text-balance text-[clamp(2.35rem,10.5vw,5.25rem)]">
                {HERO_HEADLINE}
              </h1>
              <p className="rise rise-late mt-4 max-w-full text-pretty text-[clamp(1.15rem,1.45vw,1.7rem)] leading-snug text-bone lg:mt-5 lg:max-w-[32ch]">
                {HERO_SUBHEAD}
              </p>
            </div>
            <div className="min-w-0 w-full lg:col-span-4 lg:col-start-9 lg:max-w-sm lg:pb-1">
              <p className="rise rise-late max-w-full text-base leading-relaxed text-pretty text-mist">{HERO_SUBLINE}</p>
              <p className="kicker kicker-quiet mt-4 max-w-full text-pretty">{LOCATION} · Nationwide and remote</p>
              <BriefLink className="mt-6" />
            </div>
          </Container>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="bg-bone">
        <Container className="py-16 lg:py-20">
          <p className="kicker">Services</p>
          <h2 id="pillars-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Build, connect, modernize, and lead
          </h2>
        </Container>
        <ul>
          {tilePillars.map((pillar, index) => (
            <li key={pillar.slug} className="border-t border-line">
              <Link href={pillarPath(pillar.slug)} className="group grid lg:grid-cols-12">
                <div className={`relative min-h-[52vw] lg:col-span-7 lg:min-h-[68vh] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <MediaLoop clip={pillarClips[pillar.slug]} />
                </div>
                <div className="flex flex-col justify-end px-5 py-10 sm:px-8 lg:col-span-5 lg:px-14 lg:py-16">
                  <p className="kicker">
                    {pillarCode(pillar.slug)} — {pillar.name}
                  </p>
                  <h3 className="display mt-4 text-[clamp(2rem,4vw,3.5rem)] group-hover:underline group-hover:decoration-bronze group-hover:underline-offset-8">
                    {pillar.seoTitle}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-body">{pillar.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <SmallBusinessTeaser />

      <section aria-labelledby="offers-heading" className="border-t border-line bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker">First steps</p>
          <h2 id="offers-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Named first steps
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
            Six fixed scopes. Each has a length and a written outcome. You get the quote after a free call. If you continue within 60 days, that fee is credited toward the next phase.
          </p>
          <ol className="mt-12 border-t border-line">
            {offers.map((offer, index) => (
              <li key={offer.slug}>
                <OfferSummary offer={offer} index={index} />
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TextLink href="/offers">All starter offers</TextLink>
          </div>
        </Container>
      </section>

      <EngagementPath />

      <section aria-labelledby="senior-heading" className="on-ink relative overflow-x-clip border-t border-amber-seam bg-ink text-bone">
        <Image src={cornerstoneStill.src} alt="" fill sizes="100vw" className="parallax object-cover opacity-30" />
        <div className="absolute inset-0 bg-ink/86" />
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative py-16 lg:py-24">
          <p className="kicker">Practice</p>
          <h2 id="senior-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Why a senior-led practice
          </h2>
          <ul className="mt-10 max-w-3xl border-t border-ink-line">
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">Founder-led. Mike Gotfryd is the principal on the work.</li>
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">The person who designs it builds it. There is no handoff to juniors.</li>
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">Scopes are plain, with a fixed fee for the first step and a fixed price for the build that follows.</li>
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">If it does not make sense, we will tell you, and you keep the scoping notes.</li>
          </ul>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <BriefLink />
            <TextLink href="/about" tone="light">About Mike</TextLink>
          </div>
        </Container>
      </section>

      <PracticeValue />

      <section aria-labelledby="ai-heading" className="on-ink bg-ink text-bone">
        <Container className="grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="relative min-h-[52vw] lg:col-span-6 lg:min-h-[420px]">
            <Image src={clips.ai.poster} alt={clips.ai.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="kicker">AI</p>
            <h2 id="ai-heading" className="display mt-4 text-[clamp(2.4rem,5vw,4.25rem)]">
              Pilots that never reach production.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              The hard part of an agent is the integration. We build assistants and agents that can see your systems, with a person in the approval path. We also tell you when the first step is a plan, not a build.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CtaLink href="/ai">See the AI practice</CtaLink>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={homeFaqs} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="brief-heading" className="on-ink relative overflow-hidden border-t border-amber-seam bg-ink text-bone">
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative grid grid-cols-12 gap-x-6 gap-y-10 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Contact</p>
            <h2 id="brief-heading" className="display mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">
              Book a 30-minute call
            </h2>
            <p className="mt-5 text-base leading-relaxed text-mist">
              Or write directly to <ObfuscatedEmail className="font-semibold text-bone underline decoration-ash underline-offset-4 hover:decoration-amber" />.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <BriefForm tone="ink" />
          </div>
        </Container>
      </section>
    </>
  );
}
