import { CtaLink } from "@/components/brief-link";
import { SHOW_PRICES, formatFromPrice, FEE_CREDIT, offerQuoteAction, type Offer } from "@/lib/offers";

export function OfferDetail({
  offer,
  heading = "h3",
  action,
  index = 0,
}: {
  offer: Offer;
  heading?: "h2" | "h3";
  action?: { href: string; label: string };
  index?: number;
}) {
  const Title = heading;
  const link = action ?? offerQuoteAction(offer);
  return (
    <article id={heading === "h2" ? offer.slug : undefined} className="scroll-mt-28 grid gap-8 border-t border-line py-12 text-copy lg:grid-cols-12 lg:py-16">
      <div className="lg:col-span-4">
        <p className="kicker kicker-quiet">{String(index + 1).padStart(2, "0")} · {offer.length}</p>
        <Title className="display mt-3 text-[clamp(2rem,3.5vw,3.25rem)]">{offer.name}</Title>
        {SHOW_PRICES ? <p className="mt-4 text-2xl font-medium tracking-tight">{formatFromPrice(offer.priceFrom)}</p> : null}
        <CtaLink href={link.href} className="mt-6">
          {link.label}
        </CtaLink>
      </div>
      <div className="lg:col-span-8">
        <p className="max-w-[62ch] text-lg leading-relaxed text-body">{offer.summary}</p>
        <p className="mt-8 text-sm font-semibold">What is included</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {offer.included.map((item) => (
            <li key={item} className="border-t border-line pt-2 text-sm leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm font-semibold">What you leave with</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {offer.leaveWith.map((item) => (
            <li key={item} className="border border-line bg-paper px-3 py-2 text-sm">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[62ch] text-sm leading-relaxed text-body">{FEE_CREDIT}</p>
      </div>
    </article>
  );
}

export function OfferSummary({ offer, index = 0 }: { offer: Offer; index?: number }) {
  const link = offerQuoteAction(offer);
  return (
    <article className="grid items-baseline gap-3 border-b border-line py-6 md:grid-cols-12 md:gap-6">
      <p className="kicker kicker-quiet md:col-span-2">{String(index + 1).padStart(2, "0")} · {offer.length}</p>
      <h3 className="text-xl font-medium tracking-tight md:col-span-3">{offer.name}</h3>
      <p className="text-sm leading-relaxed text-body md:col-span-5">
        {offer.summary}
        {SHOW_PRICES ? ` ${formatFromPrice(offer.priceFrom)}.` : ""}
      </p>
      <CtaLink href={link.href} className="md:col-span-2 md:justify-self-end">
        {link.label}
      </CtaLink>
    </article>
  );
}
