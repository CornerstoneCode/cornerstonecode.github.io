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
      <Container className="pb-16 pt-32 lg:pb-24">
        <Breadcrumb items={crumbs} />
        <p className="kicker mt-8 text-body">Services</p>
        <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)]">Software consulting services</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
          Four pillars from a practice in {LOCATION}, serving clients nationwide and remote. AI sits in the work. It is not a fifth offer.
        </p>
        <ul className="mt-16 border-t border-stone">
          {services.map((service) => (
            <li key={service.slug} className="border-b border-stone">
              <Link href={servicePath(service.slug)} className="grid grid-cols-12 gap-x-4 gap-y-3 py-8">
                <span className="kicker col-span-12 text-body md:col-span-2">
                  {serviceCode(service.slug)} {service.name}
                </span>
                <span className="display col-span-12 text-3xl md:col-span-6">{service.seoTitle}</span>
                <span className="col-span-12 text-base leading-relaxed text-body md:col-span-4">{service.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-xl text-base leading-relaxed text-body">{SUPPORT_NOTE}</p>
        <div className="mt-8">
          <BriefLink />
        </div>
      </Container>
    </>
  );
}
