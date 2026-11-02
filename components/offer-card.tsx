import { CtaLink } from "@/components/brief-link";
import { SHOW_PRICES, formatFromPrice, FEE_CREDIT, offerQuoteAction, type Offer } from "@/lib/offers";

export function OfferDetail({
  offer,
  heading = "h3",
  action,
}: {
  offer: Offer;
  heading?: "h2" | "h3";
  action?: { href: string; label: string };
}) {
  const Title = heading;
  const link = action ?? offerQuoteAction(offer);
  return (
    <article id={heading === "h2" ? offer.slug : undefined} className="scroll-mt-28 border border-stone bg-bone p-6 text-ink sm:p-8">
      <p className="kicker text-body">{offer.length}</p>
      <Title className="display mt-3 text-[clamp(1.8rem,3vw,2.6rem)]">{offer.name}</Title>
      {SHOW_PRICES ? <p className="mt-4 text-2xl font-medium tracking-tight">{formatFromPrice(offer.priceFrom)}</p> : null}
      <p className="mt-4 text-base leading-relaxed text-body">{offer.summary}</p>
      <p className="mt-8 text-sm font-semibold">What is included</p>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
        {offer.included.map((item) => (
          <li key={item} className="border-t border-stone pt-2">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm font-semibold">What you leave with</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {offer.leaveWith.map((item) => (
          <li key={item} className="border border-stone px-3 py-2 text-sm">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm leading-relaxed text-body">{FEE_CREDIT}</p>
      <CtaLink href={link.href} className="mt-6">
        {link.label}
      </CtaLink>
    </article>
  );
}

export function OfferSummary({ offer }: { offer: Offer }) {
  return (
    <article className="flex h-full flex-col border border-stone bg-bone p-6">
      <p className="kicker text-body">{offer.length}</p>
      <h3 className="mt-3 text-xl font-medium tracking-tight">{offer.name}</h3>
      {SHOW_PRICES ? <p className="mt-3 text-lg font-medium">{formatFromPrice(offer.priceFrom)}</p> : null}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-body">{offer.summary}</p>
      <CtaLink href={offerQuoteAction(offer).href} className="mt-6 self-start">
        {offerQuoteAction(offer).label}
      </CtaLink>
    </article>
  );
}
