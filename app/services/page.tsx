import Link from "next/link";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { ServiceIcon } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { servicePath, services } from "@/lib/services";
import { SUPPORT_NOTE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Four practices — Build, Connect, Modernize, and Lead — with AI woven through the work, plus support retainers.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Four pillars, one practice."
        lede="We build custom software, connect the systems you already run, modernize applications and look after them, and provide engineering leadership. AI is part of each pillar."
      />
      <section aria-labelledby="service-list-heading" className="py-16 sm:py-20">
        <Container>
          <h2 id="service-list-heading" className="sr-only">
            Service pillars
          </h2>
          <ul className="grid gap-4">
            {services.map((service, index) => (
              <li key={service.slug}>
                <article className="grid gap-6 rounded-2xl border border-line bg-raised p-6 sm:p-8 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-3">
                      <ServiceIcon slug={service.slug} className="size-6 text-accent" />
                      <span className="font-serif text-sm text-slate">0{index + 1}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl text-ink">
                      <Link
                        href={servicePath(service.slug)}
                        className="underline decoration-accent underline-offset-4"
                      >
                        {service.name}
                      </Link>
                    </h3>
                    <p className="mt-3 font-serif text-lg italic text-ink">{service.tagline}</p>
                  </div>
                  <div className="md:col-span-8">
                    <p className="text-lg leading-relaxed text-slate">{service.summary}</p>
                    <p className="mt-3 text-base text-slate">{service.fit}</p>
                    <p className="mt-6">
                      <Link
                        href={servicePath(service.slug)}
                        className="font-semibold text-accent underline underline-offset-4"
                      >
                        View {service.name}
                      </Link>
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section aria-labelledby="retainer-heading" className="pb-16 sm:pb-20">
        <Container>
          <div className="max-w-2xl border-t border-line pt-12">
            <h2 id="retainer-heading" className="font-serif text-3xl tracking-tight text-ink">
              Support, as a partnership
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">{SUPPORT_NOTE}</p>
          </div>
        </Container>
      </section>
      <CtaBand
        title="Not sure which pillar fits?"
        lede="Describe the situation. We will tell you if one of the four practices is the right shape, or if it is not."
      />
    </>
  );
}
