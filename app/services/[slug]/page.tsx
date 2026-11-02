import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { Schematic } from "@/components/schematics";
import { pageMetadata } from "@/lib/metadata";
import { getService, serviceCode, servicePath, services, type ServiceSlug } from "@/lib/services";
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
      <Container className="grid grid-cols-12 gap-x-6 gap-y-12 border-b border-line py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-7">
          <p className="meta">
            <Link href="/services" className="underline decoration-line underline-offset-4">
              Services
            </Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{serviceCode(service.slug)}</span>
          </p>
          <h1 className="mt-5 max-w-[10ch] text-[clamp(3.5rem,11vw,8rem)] font-medium leading-[0.86] tracking-[-0.055em]">
            {service.name}
          </h1>
          <p className="mt-8 max-w-md text-xl leading-snug text-text">{service.tagline}</p>
          <p className="meta mt-4">{service.fit}</p>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:pt-16">
          <Schematic slug={service.slug} />
        </div>
      </Container>

      <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="text-2xl tracking-[-0.03em]">What it is</h2>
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
                <p className="col-span-12 text-base leading-relaxed text-muted md:col-span-7">{engagement.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">{SUPPORT_NOTE}</p>
          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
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
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
