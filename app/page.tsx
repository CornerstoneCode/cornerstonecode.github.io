import Link from "next/link";
import { BriefForm } from "@/components/brief-form";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { homeFaqs } from "@/lib/faqs";
import { homeJsonLd } from "@/lib/json-ld";
import { clips, cornerstoneStill } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { serviceCode, servicePath, services, type ServiceSlug } from "@/lib/services";
import { CONTACT_EMAIL, HERO_HEADLINE, HERO_SUBHEAD, HERO_SUBLINE, LOCATION, SITE_DESCRIPTION, engagementSheet } from "@/lib/site";
import Image from "next/image";

const pillarClips: Record<ServiceSlug, (typeof clips)[ServiceSlug]> = {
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
  const audiences = services.flatMap((service) =>
    service.audience
      ? [{ id: service.slug, label: service.audience.name, line: service.tagline, detail: service.audience.detail }]
      : [],
  );

  return (
    <>
      <JsonLd data={homeJsonLd(homeFaqs)} />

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
              <p className="rise rise-late mt-4 max-w-full text-pretty text-[clamp(1.15rem,1.45vw,1.7rem)] leading-snug text-bone/95 lg:mt-5 lg:max-w-[32ch]">
                {HERO_SUBHEAD}
              </p>
            </div>
            <div className="min-w-0 w-full lg:col-span-4 lg:col-start-9 lg:max-w-sm lg:pb-1">
              <p className="rise rise-late max-w-full text-base leading-relaxed text-pretty text-bone/85">{HERO_SUBLINE}</p>
              <p className="kicker mt-4 max-w-full text-pretty text-bone/70">{LOCATION} · Nationwide and remote</p>
              <BriefLink className="mt-6" />
            </div>
          </Container>
        </div>
      </section>

      <section aria-labelledby="pillars-heading" className="bg-bone">
        <Container className="py-16 lg:py-20">
          <p className="kicker text-body">Services</p>
          <h2 id="pillars-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Build, connect, modernize, and lead
          </h2>
        </Container>
        <ul>
          {services.map((service, index) => (
            <li key={service.slug} className="border-t border-stone">
              <Link href={servicePath(service.slug)} className="group grid lg:grid-cols-12">
                <div className={`relative min-h-[52vw] lg:col-span-7 lg:min-h-[68vh] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <MediaLoop clip={pillarClips[service.slug]} />
                </div>
                <div className="flex flex-col justify-end px-5 py-10 sm:px-8 lg:col-span-5 lg:px-14 lg:py-16">
                  <p className="kicker text-body">
                    {serviceCode(service.slug)} — {service.name}
                  </p>
                  <h3 className="display mt-4 text-[clamp(2rem,4vw,3.5rem)] group-hover:underline group-hover:decoration-amber group-hover:underline-offset-8">
                    {service.seoTitle}
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-body">{service.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cornerstone-heading" className="relative min-h-[72vh] overflow-x-clip bg-amber text-ink">
        <Image
          src={cornerstoneStill.src}
          alt={cornerstoneStill.alt}
          fill
          sizes="100vw"
          className="parallax object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-amber/78" />
        <Container className="relative flex min-h-[72vh] items-end py-16 lg:py-24">
          <h2 id="cornerstone-heading" className="display max-w-4xl text-[clamp(2.8rem,6vw,6rem)]">
            The cornerstone your systems are built on.
          </h2>
        </Container>
      </section>

      <section aria-labelledby="audiences-heading" className="bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">Who we help</p>
          <h2 id="audiences-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Startups, mid-size companies, enterprises
          </h2>
          <ul className="mt-12 border-t border-stone">
            {audiences.map((audience) => {
              const service = services.find((item) => item.slug === audience.id);
              return (
                <li key={audience.id} className="grid gap-4 border-b border-stone py-10 lg:grid-cols-12 lg:items-end">
                  <p className="kicker text-body lg:col-span-3">{audience.label}</p>
                  <p className="display text-[clamp(2rem,4.5vw,4rem)] lg:col-span-6">{audience.line}</p>
                  <div className="lg:col-span-3">
                    <p className="text-base leading-relaxed text-body">{audience.detail}</p>
                    {service ? (
                      <Link href={servicePath(service.slug)} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                        {service.seoTitle}
                      </Link>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="engage-heading" className="on-ink bg-ink text-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-bone/60">Engagement</p>
            <h2 id="engage-heading" className="display mt-4 text-[clamp(2.4rem,4vw,3.75rem)]">
              How we engage.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-bone/75">
              Five shapes. The pillar tells you which one. A retainer is available on any of them.
            </p>
          </div>
          <ol className="col-span-12 lg:col-span-8">
            {engagementSheet.map((row) => (
              <li key={row.code} className="grid grid-cols-12 gap-3 border-t border-bone/15 py-5">
                <span className="kicker col-span-12 text-amber md:col-span-1">{row.code}</span>
                <span className="col-span-12 text-lg md:col-span-4">{row.type}</span>
                <span className="col-span-12 text-sm leading-relaxed text-bone/75 md:col-span-7">
                  {row.scope}
                  <span className="kicker mt-2 block text-bone/55">{row.pillar}</span>
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-body">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={homeFaqs} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="brief-heading" className="bg-amber text-ink">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Contact</p>
            <h2 id="brief-heading" className="display mt-4 text-[clamp(2.4rem,4.5vw,4rem)]">
              Every project starts with a conversation.
            </h2>
            <p className="mt-5 text-base leading-relaxed">
              Or write directly to{" "}
              <a className="font-semibold underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <BriefForm email={CONTACT_EMAIL} tone="amber" />
          </div>
        </Container>
      </section>
    </>
  );
}
