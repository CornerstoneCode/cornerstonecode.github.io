import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { ClosingCta } from "@/components/closing-cta";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { pillars } from "@/lib/services";
import { pillarCode, pillarPath } from "@/lib/slugs";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export const metadata = pageMetadata({
  title: "Services",
  description: "Five ways we work with companies, each starting with a small, fixed first step: build, connect, modernize, lead, and AI.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-20 pt-32 lg:pb-28 lg:pt-40">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-10 text-amber">Services</p>
          <h1 className="display mt-6 max-w-4xl text-[clamp(2.7rem,6vw,5.5rem)] text-balance">Five ways we work with companies.</h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-pretty text-bone/80">
            Each starts with a small, fixed first step.
          </p>
        </Container>
      </section>
      <section className="bg-bone" aria-label="Practices">
        <Container className="py-8 lg:py-12">
          <ol className="border-t border-stone">
            {pillars.map((pillar) => (
              <li key={pillar.slug} className="border-b border-stone">
                <Link href={pillarPath(pillar.slug)} className="group grid gap-4 py-10 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-12">
                  <span className="kicker text-body lg:col-span-2">
                    {pillarCode(pillar.slug)} {pillar.name}
                  </span>
                  <span className="display text-[clamp(1.8rem,3vw,2.7rem)] text-balance group-hover:underline group-hover:decoration-amber group-hover:underline-offset-8 lg:col-span-10">
                    {pillar.heroLine}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <ClosingCta title="If you're weighing a project, we're glad to talk it through." />
    </>
  );
}
