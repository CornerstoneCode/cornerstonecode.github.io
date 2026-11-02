import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { serviceFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { clips } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { getService, servicePath, services, type ServiceSlug } from "@/lib/services";
import { LOCATION, SUPPORT_NOTE } from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const headers = {
  build: clips.build,
  connect: clips.connect,
  modernize: clips.modernize,
  lead: clips.lead,
} as const;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return {};
  }
  return pageMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: servicePath(service.slug),
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    notFound();
  }

  const faqs = serviceFaqs[service.slug];
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.seoTitle, path: servicePath(service.slug) },
  ];

  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, service, faqs })} />
      <section className="on-ink relative flex min-h-[78svh] items-end text-bone">
        <MediaLoop clip={headers[service.slug]} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <Container className="relative pb-12 pt-32 lg:pb-16">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/70">{service.name}</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5.5rem)]">{service.seoTitle}</h1>
          <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-bone/90">
            {service.definition.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="kicker mt-6 text-bone/65">
            {service.fit} · {LOCATION} · Nationwide and remote
          </p>
        </Container>
      </section>

      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="display text-4xl">How the work is shaped</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-body">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 className="display text-4xl">What&apos;s included</h2>
            <ul className="mt-5 border-t border-stone font-mono text-sm">
              {service.includes.map((item, index) => (
                <li key={item} className="grid grid-cols-12 gap-3 border-b border-stone py-3">
                  <span className="col-span-2 text-body">{String(index + 1).padStart(2, "0")}</span>
                  <span className="col-span-10">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="engagements-heading" className="on-ink bg-ink text-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-bone/60">Typical</p>
          <h2 id="engagements-heading" className="display mt-4 text-4xl">
            Engagements
          </h2>
          <ul className="mt-10">
            {service.engagements.map((engagement, index) => (
              <li key={engagement.title} className="grid grid-cols-12 gap-3 border-t border-bone/15 py-6">
                <span className="kicker col-span-12 text-amber md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="col-span-12 text-xl md:col-span-4">{engagement.title}</h3>
                <p className="col-span-12 text-base leading-relaxed text-bone/75 md:col-span-7">{engagement.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-bone/75">{SUPPORT_NOTE}</p>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-body">{service.name}</p>
            <h2 id="faq-heading" className="display mt-4 text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={faqs} />
          </div>
          <div className="col-span-12 mt-4 flex flex-col gap-6 sm:flex-row sm:items-center">
            <BriefLink />
            <OtherServices current={service.slug} />
          </div>
        </Container>
      </section>
    </>
  );
}

function OtherServices({ current }: { current: ServiceSlug }) {
  const others = services.filter((service) => service.slug !== current);
  return (
    <nav aria-label="Other services">
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {others.map((service) => (
          <li key={service.slug}>
            <Link href={servicePath(service.slug)} className="text-sm text-body underline decoration-stone underline-offset-4 hover:text-ink">
              {service.seoTitle}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
