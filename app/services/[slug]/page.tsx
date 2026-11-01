import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { IconCheck } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { getService, servicePath, services, type ServiceSlug } from "@/lib/services";
import { SUPPORT_NOTE } from "@/lib/site";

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
    title: service.name,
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

  return (
    <>
      <PageHeader eyebrow="Services" title={service.name} lede={service.tagline}>
        <p className="mt-4 text-base text-slate">{service.fit}</p>
        <nav aria-label="Breadcrumb" className="mt-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-slate">
            <li>
              <Link href="/services" className="font-semibold text-accent underline underline-offset-4">
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {service.name}
            </li>
          </ol>
        </nav>
      </PageHeader>

      <section aria-labelledby="what-heading" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="what-heading" className="font-serif text-3xl tracking-tight text-ink">
              What it is
            </h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate">
              {service.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl tracking-tight text-ink">What&apos;s included</h2>
            <ul className="mt-5 space-y-3">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-slate">
                  <IconCheck className="mt-1 size-5 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="engagements-heading" className="border-t border-line bg-raised py-16 sm:py-20">
        <Container>
          <h2 id="engagements-heading" className="font-serif text-3xl tracking-tight text-ink">
            Typical engagements
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {service.engagements.map((engagement) => (
              <li key={engagement.title} className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-serif text-xl text-ink">{engagement.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate">{engagement.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="service-cta" className="py-16 sm:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 id="service-cta" className="font-serif text-3xl tracking-tight text-ink">
              Start with {service.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">{SUPPORT_NOTE}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                All services
              </ButtonLink>
            </div>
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
    <nav aria-label="Other services" className="mt-10">
      <p className="text-sm font-semibold text-ink">Other pillars</p>
      <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
        {others.map((service) => (
          <li key={service.slug}>
            <Link
              href={servicePath(service.slug)}
              className="font-semibold text-accent underline underline-offset-4"
            >
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
