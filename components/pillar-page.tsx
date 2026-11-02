import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink, TextLink } from "@/components/brief-link";
import { ChipWall } from "@/components/chip-wall";
import { ClosingCta } from "@/components/closing-cta";
import { Container } from "@/components/container";
import { EngagementPath } from "@/components/engagement-path";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { OfferDetail } from "@/components/offer-card";
import { PracticeValue } from "@/components/practice-value";
import { SmallBusinessConnect } from "@/components/small-business";
import { pageJsonLd } from "@/lib/json-ld";
import { clips } from "@/lib/media";
import { offerPath } from "@/lib/offers";
import { getPillar, offersOnPillar, systemsNote, type Pillar } from "@/lib/services";
import { pillarCode, pillarPath } from "@/lib/slugs";
import { LOCATION } from "@/lib/site";

export function PillarPage({ pillar }: { pillar: Pillar }) {
  const clip = clips[pillar.slug];
  const pillarOffers = offersOnPillar(pillar);
  const featured = pillarOffers[0];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: pillar.name, path: pillarPath(pillar.slug) },
  ];
  const related = pillar.related;

  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, pillar, offers: pillarOffers, faqs: pillar.faqs })} />

      <section className="on-ink relative flex min-h-[78svh] items-end text-bone" aria-labelledby="pillar-heading">
        <MediaLoop clip={clip} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
        <Container className="relative pb-12 pt-32 lg:pb-16">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/75">
            {pillarCode(pillar.slug)} — {pillar.name}
          </p>
          <h1 id="pillar-heading" className="display mt-4 max-w-4xl text-[clamp(2.5rem,6vw,5.25rem)]">
            {pillar.heroLine}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/90">{pillar.subhead}</p>
          <p className="kicker mt-6 text-bone/70">
            {pillar.fit} · {LOCATION} · Nationwide and remote
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <BriefLink />
            {featured ? (
              <TextLink href={offerPath(featured.slug)} tone="light">
                {featured.cta}
              </TextLink>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="pains-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">{pillar.name}</p>
          <h2 id="pains-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Sound familiar?
          </h2>
          <ul className="mt-10 max-w-3xl border-t border-stone">
            {pillar.pains.map((pain, index) => (
              <li key={pain} className="grid grid-cols-12 gap-4 border-b border-stone py-5">
                <span className="kicker col-span-2 text-body sm:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="col-span-10 text-lg leading-relaxed sm:col-span-11">{pain}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {pillar.slug === "connect" ? <SmallBusinessConnect /> : null}

      <section className="bg-amber text-ink" aria-labelledby="deliver-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker">Scope</p>
          <h2 id="deliver-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            {pillar.doors ? "Two ways in" : "What we deliver"}
          </h2>
          {pillar.doors ? (
            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              {pillar.doors.map((door) => (
                <div key={door.title}>
                  <h3 className="display text-[clamp(1.8rem,3vw,2.6rem)]">{door.title}</h3>
                  <p className="mt-4 text-base leading-relaxed">{door.lede}</p>
                  <ul className="mt-6 border-t border-ink/20">
                    {door.items.map((item) => (
                      <li key={item} className="border-b border-ink/20 py-3 text-base leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ol className="mt-10 max-w-3xl border-t border-ink/20 font-mono text-sm">
              {pillar.deliverables.map((item, index) => (
                <li key={item} className="grid grid-cols-12 gap-3 border-b border-ink/20 py-3">
                  <span className="col-span-2 sm:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                  <span className="col-span-10 font-sans text-base sm:col-span-11">{item}</span>
                </li>
              ))}
            </ol>
          )}
        </Container>
      </section>

      <section className="on-ink bg-ink text-bone" aria-labelledby="who-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-bone/70">Fit</p>
          <h2 id="who-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Who it is for
          </h2>
          <ul className="mt-10">
            {pillar.audiences.map((audience) => (
              <li key={audience.name} className="grid gap-3 border-t border-bone/15 py-6 md:grid-cols-12">
                <h3 className="text-xl md:col-span-4">{audience.name}</h3>
                <p className="text-base leading-relaxed text-bone/80 md:col-span-8">{audience.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="offer-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">First step</p>
          <h2 id="offer-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            A named first step
          </h2>
          <div className={`mt-10 grid gap-6 ${pillarOffers.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`}>
            {pillarOffers.map((offer) => (
              <OfferDetail key={offer.slug} offer={offer} />
            ))}
          </div>
          {pillar.bridge ? (
            <div className="mt-12 max-w-3xl border-t border-stone pt-8">
              <h3 className="text-2xl font-medium tracking-tight">{pillar.bridge.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-body">{pillar.bridge.body}</p>
              <TextLink href={pillar.bridge.href}>{pillar.bridge.label}</TextLink>
            </div>
          ) : null}
        </Container>
      </section>

      <EngagementPath />

      {pillar.slug === "connect" ? <PracticeValue /> : null}

      <section className="bg-bone" aria-labelledby="systems-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">Capability</p>
          <h2 id="systems-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Systems we work with
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-body">{systemsNote}</p>
          <ChipWall groups={pillar.systems} />
        </Container>
      </section>

      <section className="border-t border-stone bg-bone" aria-labelledby="faq-heading">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-body">{pillar.name}</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={pillar.faqs} />
            <nav aria-label="Related practices" className="mt-8">
              <p className="kicker text-body">Related</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {related.map((slug) => {
                  const item = getPillar(slug);
                  if (!item) {
                    return null;
                  }
                  return (
                    <li key={slug}>
                      <Link href={pillarPath(slug)} className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link href="/offers" className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                    All starter offers
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </Container>
      </section>

      <ClosingCta
        title={pillar.close}
        body="Thirty minutes with Mike. If a fixed-fee first step is the right move, you will leave the call knowing which one."
        secondary={featured ? { href: offerPath(featured.slug), label: featured.cta } : undefined}
      />
    </>
  );
}
