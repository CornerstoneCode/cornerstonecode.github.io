import { Breadcrumb } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { OfferDetail } from "@/components/offer-card";
import { offerFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { FEE_CREDIT, offers, offersDescription } from "@/lib/offers";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Starter offers", path: "/offers" },
];

const book = { href: "/contact", label: "Book a 30-minute call" };

export const metadata = pageMetadata({
  title: "Fixed-fee starter offers",
  description: offersDescription(),
  path: "/offers",
});

export default function OffersPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, offers, faqs: offerFaqs })} />
      <Container className="pb-8 pt-32">
        <Breadcrumb items={crumbs} />
        <p className="kicker mt-8 text-body">Offers</p>
        <h1 className="display mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5rem)]">A named first step, with a fixed fee and a fixed length.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-body">
          Each offer is a product you can buy before a larger scope. You leave with something written. {FEE_CREDIT} If the work should not continue, we say so, and you keep the notes.
        </p>
      </Container>
      <Container className="grid gap-6 pb-16 lg:pb-24">
        {offers.map((offer) => (
          <OfferDetail key={offer.slug} offer={offer} heading="h2" action={book} />
        ))}
      </Container>
      <section className="border-t border-stone bg-bone" aria-labelledby="offer-faq-heading">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker text-body">Questions</p>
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
