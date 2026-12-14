import Link from "next/link";
import { SoftName } from "@/components/soft-name";
import { offerHref, offersFor, leadOffer, leadPractice, practiceGroups, type PracticeGroup } from "@/lib/practices";
import type { Offer } from "@/lib/offers";

const linkClass =
  "block min-h-11 max-w-full break-words py-1 text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze";

export function PracticeBands({ detail = false }: { detail?: boolean }) {
  const lead = leadOffer();

  return (
    <div>
      <ol className="grid gap-12 lg:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
        {practiceGroups.map((group, index) => (
          <li key={group.id} className="min-w-0 border-t-2 border-bronze pt-6">
            <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-[clamp(1.75rem,2.4vw,2.25rem)] font-medium tracking-tight text-balance">
              <Link href={group.links[0]?.href ?? "/services"} className="underline decoration-transparent underline-offset-8 hover:decoration-bronze">
                {group.title}
              </Link>
            </h3>
            <p className="mt-4 max-w-[48ch] break-words text-base leading-relaxed text-pretty text-body">{group.summary}</p>
            <ExtraLinks group={group} />
            <FirstSteps group={group} detail={detail} />
          </li>
        ))}
      </ol>
      <p className="mt-12 border-t border-line pt-6 text-base leading-relaxed text-pretty text-body">
        <Link href={leadPractice.href} className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
          {leadPractice.title}
        </Link>
        {". "}
        {leadPractice.summary}
        {" Named first step: "}
        <Link href={offerHref(lead.slug)} className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
          {lead.name}
        </Link>
        {detail ? ` (${lead.length}). ${lead.summary}` : "."}
      </p>
    </div>
  );
}

function ExtraLinks({ group }: { group: PracticeGroup }) {
  const links = group.links.filter((link) => link.label !== group.title);
  if (links.length === 0) return null;
  return (
    <ul className="mt-4 min-w-0">
      {links.map((link) => (
        <li key={link.href} className="min-w-0">
          <Link href={link.href} className={linkClass}>
            <SoftName name={link.label} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

function FirstSteps({ group, detail }: { group: PracticeGroup; detail: boolean }) {
  const offers = offersFor(group.offerSlugs);
  if (offers.length === 0) {
    return (
      <p className="mt-4 text-sm leading-relaxed text-pretty text-body">
        The projects are public. Custom extensions and commercial support start with a conversation.
      </p>
    );
  }
  if (!detail) {
    return (
      <p className="mt-4 text-sm leading-relaxed text-pretty text-body">
        {offers.length > 1 ? "Named first steps: " : "Named first step: "}
        {offers.map((offer, index) => (
          <StepName key={offer.slug} offer={offer} first={index === 0} />
        ))}
        .
      </p>
    );
  }
  return (
    <ul className="mt-5 space-y-4">
      {offers.map((offer) => (
        <li key={offer.slug}>
          <Link href={offerHref(offer.slug)} className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
            {offer.name}
          </Link>
          <p className="kicker kicker-quiet mt-2">{offer.length}</p>
          <p className="mt-2 text-sm leading-relaxed text-pretty text-body">{offer.summary}</p>
        </li>
      ))}
    </ul>
  );
}

function StepName({ offer, first }: { offer: Offer; first: boolean }) {
  return (
    <>
      {first ? null : "; "}
      <Link href={offerHref(offer.slug)} className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
        {offer.name}
      </Link>
    </>
  );
}
