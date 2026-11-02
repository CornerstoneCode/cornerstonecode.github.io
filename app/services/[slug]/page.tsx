import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { Schematic } from "@/components/schematics";
import { serviceFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { getService, servicePath, services, type ServiceSlug } from "@/lib/services";
import { LOCATION, SUPPORT_NOTE } from "@/lib/site";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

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
      <Container className="grid grid-cols-12 gap-x-6 gap-y-12 border-b border-line py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-7">
          <Breadcrumb items={crumbs} />
          <p className="meta mt-8">{service.name}</p>
          <h1 className="mt-4 max-w-xl text-[clamp(2.15rem,4.2vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.04em]">
            {service.seoTitle}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-text">
            {service.definition.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="meta mt-6">
            {service.fit} · {LOCATION} · Nationwide and remote
          </p>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:pt-16">
          <Schematic slug={service.slug} />
        </div>
      </Container>

      <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="text-2xl tracking-[-0.03em]">How the work is shaped</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
            {service.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <h2 className="text-2xl tracking-[-0.03em]">What&apos;s included</h2>
          <ul className="mt-5 border-t border-line font-mono text-sm">
            {service.includes.map((item, index) => (
              <li key={item} className="grid grid-cols-12 gap-3 border-b border-line py-3">
                <span className="col-span-2 text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="col-span-10 text-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <section aria-labelledby="engagements-heading" className="border-t border-line">
        <Container className="py-16 lg:py-24">
          <p className="meta">Typical</p>
          <h2 id="engagements-heading" className="mt-4 text-3xl tracking-[-0.04em]">
            Engagements
          </h2>
          <ul className="mt-10">
            {service.engagements.map((engagement, index) => (
              <li key={engagement.title} className="grid grid-cols-12 gap-3 border-t border-line py-6">
                <span className="meta col-span-12 md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="col-span-12 text-xl tracking-[-0.03em] md:col-span-4">{engagement.title}</h3>
                <p className="col-span-12 text-base leading-relaxed text-muted md:col-span-7">
                  {engagement.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">{SUPPORT_NOTE}</p>
        </Container>
      </section>

      <section aria-labelledby="faq-heading" className="border-t border-line">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="meta">{service.name}</p>
            <h2 id="faq-heading" className="mt-4 text-3xl tracking-[-0.04em]">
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
            <Link
              href={servicePath(service.slug)}
              className="text-sm text-muted underline decoration-line underline-offset-4 hover:text-text"
            >
              {service.seoTitle}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
