import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { ClosingCta } from "@/components/closing-cta";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { PracticeBands } from "@/components/practice-bands";
import { PracticeValue } from "@/components/practice-value";
import { serviceFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { offers } from "@/lib/offers";
import { consultingIndexParams, siteConfig } from "@/lib/site-config";

type ConsultingIndexProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return consultingIndexParams();
}

export const dynamic = "force-static";

export const dynamicParams = false;

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export async function generateMetadata(): Promise<Metadata> {
  if (!siteConfig.consultingEnabled) {
    return { robots: { index: false, follow: false } };
  }
  return pageMetadata({
    title: "Services",
    description:
      "Connect, AI, modernize and build, and open source. Lead is fractional technical leadership. Named first steps are listed with their length.",
    path: "/services",
  });
}

export default async function ServicesPage({ params }: ConsultingIndexProps) {
  if (!siteConfig.consultingEnabled) notFound();
  const { slug } = await params;
  if (slug && slug.length > 0) notFound();
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true, offers, faqs: serviceFaqs })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Services</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            Connect, AI, modernize and build, and open source.
          </h1>
          <p className="mt-5 max-w-[62ch] text-[clamp(1.125rem,1.4vw,1.375rem)] leading-relaxed text-pretty text-mist">
            Lead is fractional CTO and technical leadership, linked under the four. Where a practice already has a named first
            step, it is listed with its length. The quote depends on the systems and the work.
          </p>
        </Container>
      </section>

      <section id="first-steps" aria-labelledby="offers-heading" className="scroll-mt-24 bg-bone">
        <Container className="py-12 lg:py-16">
          <p className="kicker">Practices</p>
          <h2 id="offers-heading" className="display mt-4 max-w-3xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            Named first steps
          </h2>
          <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-body">
            Each named scope has a length and a written outcome. If you continue within 60 days, that fee is credited toward
            the next phase.
          </p>
          <div className="mt-12">
            <PracticeBands detail />
          </div>
          <div className="mt-8">
            <Link href="/offers" className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline underline-offset-4 decoration-line hover:text-bronze hover:decoration-bronze">
              All starter offers
            </Link>
          </div>
        </Container>
      </section>

      <PracticeValue />

      <section aria-labelledby="faq-heading" className="border-t border-line bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-12 lg:py-16">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={serviceFaqs} />
          </div>
        </Container>
      </section>

      <ClosingCta title="If you're weighing a project, we're glad to talk it through." />
    </>
  );
}
