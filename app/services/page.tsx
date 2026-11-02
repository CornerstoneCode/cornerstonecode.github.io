import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { serviceCode, servicePath, services } from "@/lib/services";
import { LOCATION, SUPPORT_NOTE } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Software consulting services", path: "/services" },
];

export const metadata = pageMetadata({
  title: "Software consulting services",
  description:
    "Software consulting from Birmingham, Alabama: custom software, SaaS and API integration, legacy modernization with hosting, and fractional CTO work. Nationwide.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs })} />
      <Container className="py-16 lg:py-24">
        <Breadcrumb items={crumbs} />
        <p className="meta mt-8">Services</p>
        <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          Software consulting services
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Four pillars from a practice in {LOCATION}, serving clients nationwide and remote. AI sits
          in the work. It is not a fifth offer.
        </p>
        <ul className="mt-16 border-t border-line">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-line">
              <Link href={servicePath(service.slug)} className="grid grid-cols-12 gap-x-4 gap-y-3 py-8">
                <span className="meta col-span-12 md:col-span-2">
                  {serviceCode(service.slug)} {service.name}
                </span>
                <span className="col-span-12 text-2xl tracking-[-0.03em] text-text md:col-span-6">
                  {service.seoTitle}
                </span>
                <span className="col-span-12 text-base leading-relaxed text-muted md:col-span-4">
                  {service.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-xl text-base leading-relaxed text-muted">{SUPPORT_NOTE}</p>
        <div className="mt-8">
          <BriefLink />
        </div>
      </Container>
    </>
  );
}
