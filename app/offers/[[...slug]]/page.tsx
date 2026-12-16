import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { OfferDetail } from "@/components/offer-card";
import { offerFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { FEE_CREDIT, offers, offersDescription } from "@/lib/offers";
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
  { name: "Starter offers", path: "/offers" },
];

export async function generateMetadata(): Promise<Metadata> {
  if (!siteConfig.consultingEnabled) {
    return { robots: { index: false, follow: false } };
  }
  return pageMetadata({
    title: "Named first steps",
    description: offersDescription(),
    path: "/offers",
  });
}

export default async function OffersPage({ params }: ConsultingIndexProps) {
  if (!siteConfig.consultingEnabled) notFound();
  const { slug } = await params;
  if (slug && slug.length > 0) notFound();
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, offers, faqs: offerFaqs })} />
      <Container className="pb-8 pt-32">
        <Breadcrumb items={crumbs} />
        <p className="kicker mt-8">Offers</p>
        <h1 className="display mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5rem)]">A named first step, with a fixed scope and a fixed length.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
          Each offer is a scope you can buy before a larger one. You leave with something written. The quote comes after a free call. {FEE_CREDIT} If the work should not continue, we say so, and you keep the notes.
        </p>
        <div className="mt-8">
          <BriefLink />
        </div>
      </Container>
      <Container className="py-8 lg:py-12">
        {offers.map((offer, index) => (
          <OfferDetail key={offer.slug} offer={offer} heading="h2" index={index} />
        ))}
      </Container>
      <section className="border-t border-line bg-bone" aria-labelledby="offer-faq-heading">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-10 lg:py-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="offer-faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Before the call
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={offerFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
