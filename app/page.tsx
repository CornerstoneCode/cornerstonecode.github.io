import Link from "next/link";
import { BriefForm } from "@/components/brief-form";
import { Container } from "@/components/container";
import { HeroSystem } from "@/components/hero-system";
import { PillarStage } from "@/components/pillar-stage";
import { Schematic } from "@/components/schematics";
import { SystemMap } from "@/components/system-map";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { homeFaqs } from "@/lib/faqs";
import { homeJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { serviceCode, servicePath, services } from "@/lib/services";
import {
  CONTACT_EMAIL,
  HERO_HEADLINE,
  HERO_SUBLINE,
  LOCATION,
  SITE_DESCRIPTION,
  engagementSheet,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: HERO_HEADLINE,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
});

export default function HomePage() {
  const jsonLd = homeJsonLd(homeFaqs);
  const audiences = services.flatMap((service) =>
    service.audience
      ? [
          {
            id: service.slug,
            label: service.audience.name,
            line: service.tagline,
            detail: service.audience.detail,
          },
        ]
      : [],
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="border-b border-line" aria-labelledby="hero-heading">
        <Container className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center py-16 lg:py-20">
          <HeroSystem map={<SystemMap />} audiences={audiences}>
            <p className="meta">{LOCATION} · Nationwide and remote</p>
            <h1
              id="hero-heading"
              className="mt-6 max-w-xl text-[clamp(2.05rem,3.5vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.035em] text-text"
            >
              {HERO_HEADLINE}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{HERO_SUBLINE}</p>
          </HeroSystem>
        </Container>
      </section>

      <section aria-labelledby="pillars-heading" className="border-b border-line">
        <Container className="py-16 lg:py-8">
          <p className="meta">Services</p>
          <h2
            id="pillars-heading"
            className="mt-4 max-w-xl text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em]"
          >
            Build, connect, modernize, and lead
          </h2>
          <PillarStage
            items={services.map((service) => ({
              id: service.slug,
              code: serviceCode(service.slug),
              label: service.name,
            }))}
          >
            {services.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                data-pillar={service.slug}
                className="scroll-mt-24 border-t border-line py-14 lg:min-h-[100vh] lg:py-24"
              >
                <p className="meta">
                  {serviceCode(service.slug)} {service.name}
                </p>
                <h3 className="mt-4 max-w-[12ch] text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[0.95] tracking-[-0.045em]">
                  <Link
                    href={servicePath(service.slug)}
                    className="underline decoration-line underline-offset-[0.18em] hover:decoration-accent"
                  >
                    {service.name}
                  </Link>
                </h3>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{service.summary}</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-text">{service.description[0]}</p>
                <div className="mt-10">
                  <Schematic slug={service.slug} />
                </div>
                <ul className="mt-8 border-t border-line font-mono text-sm">
                  {service.includes.map((item, index) => (
                    <li key={item} className="grid grid-cols-12 gap-3 border-b border-line py-3">
                      <span className="col-span-2 text-muted sm:col-span-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="col-span-10 text-text sm:col-span-11">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </PillarStage>
        </Container>
      </section>

      <section aria-labelledby="engage-heading" className="border-b border-line">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-4">
            <p className="meta">Engagement</p>
            <h2
              id="engage-heading"
              className="mt-4 text-[clamp(2.4rem,4vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.045em]"
            >
              How we engage.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
              Five shapes. The pillar tells you which one. A retainer is available on any of them.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <div className="hidden grid-cols-12 gap-4 border-b border-line py-3 md:grid">
              <p className="meta col-span-1">No.</p>
              <p className="meta col-span-4">Type</p>
              <p className="meta col-span-7">Scope</p>
            </div>
            <ul>
              {engagementSheet.map((row) => (
                <li key={row.code} className="grid grid-cols-12 gap-2 border-b border-line py-5 md:gap-4">
                  <span className="meta col-span-12 md:col-span-1">{row.code}</span>
                  <span className="col-span-12 text-text md:col-span-4">{row.type}</span>
                  <span className="col-span-12 text-sm leading-relaxed text-muted md:col-span-7">
                    {row.scope}
                    <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.16em]">
                      {row.pillar}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="border-b border-line">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-4">
            <p className="meta">Questions</p>
            <h2
              id="faq-heading"
              className="mt-4 text-[clamp(2.2rem,4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.04em]"
            >
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={homeFaqs} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="brief-heading">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-4">
            <p className="meta">Contact</p>
            <h2
              id="brief-heading"
              className="mt-4 text-[clamp(2.4rem,4vw,3.5rem)] font-medium leading-[0.95] tracking-[-0.045em]"
            >
              Start a brief.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Or write directly to{" "}
              <a className="text-text underline decoration-line underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <BriefForm email={CONTACT_EMAIL} />
          </div>
        </Container>
      </section>
    </>
  );
}
