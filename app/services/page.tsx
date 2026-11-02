import Link from "next/link";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { serviceCode, servicePath, services } from "@/lib/services";
import { SUPPORT_NOTE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Four practices — Build, Connect, Modernize, and Lead — with AI in the work, plus support retainers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <Container className="py-16 lg:py-24">
      <p className="meta">Services</p>
      <h1 className="mt-4 max-w-[10ch] text-[clamp(3.25rem,8vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.05em]">
        Four practices.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
        AI sits in the core of the work. It is not a fifth offer.
      </p>
      <ul className="mt-16 border-t border-line">
        {services.map((service) => (
          <li key={service.slug} className="border-b border-line">
            <Link
              href={servicePath(service.slug)}
              className="grid grid-cols-12 gap-x-4 gap-y-3 py-8"
            >
              <span className="meta col-span-2 md:col-span-1">{serviceCode(service.slug)}</span>
              <span className="col-span-10 text-3xl tracking-[-0.04em] text-text md:col-span-3">
                {service.name}
              </span>
              <span className="col-span-12 text-base leading-relaxed text-muted md:col-span-5">
                {service.summary}
              </span>
              <span className="col-span-12 text-sm text-text md:col-span-3">{service.tagline}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-xl text-base leading-relaxed text-muted">{SUPPORT_NOTE}</p>
      <div className="mt-8">
        <BriefLink />
      </div>
    </Container>
  );
}
