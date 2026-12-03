import { DesignFrame, GraphiteSlab } from "@/components/slab/graphite-slab";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { OfferDetail } from "@/components/offer-card";
import { SpecPrCanvas, SpecPrStack } from "@/components/lead/spec-pr";
import { InkHero } from "@/components/practice/ink-hero";
import { AmberClose, PracticeFaq } from "@/components/practice/practice-end";
import { practiceJsonLd } from "@/lib/json-ld";
import { LEAD_CTA, LEAD_DEFINITION, LEAD_H1, LEAD_KICKER, LEAD_SUB, LEAD_VISUAL_TEXT } from "@/lib/lead";
import { getOffer } from "@/lib/offers";
import { getPillar } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Lead", path: "/lead" },
];

const seats = [
  {
    title: "Fractional CTO",
    line: "One or two days a week, month to month.",
    file: "decisions/adr-014.md",
    body: "Decision memo\nADR-014\n\nPartner sign-in\n\nDecided\nOIDC through the existing IdP.\nNo shared passwords.\nNo new user table.",
  },
  {
    title: "Architecture review",
    line: "A written verdict, and what to fix first.",
    file: "reviews/partner-portal.md",
    body: "Architecture review\nPartner portal\n\nKeep the IdP.\nChange the sign-in.\nStop custom auth.",
  },
  {
    title: "Coding-agent governance",
    line: "A spec before the agent writes. A person on the merge.",
    file: "specs/template.md",
    body: "## Goal\n\n## Decided\n\n## Acceptance\n[ ]\n[ ]\n[ ]\n\n## Out of scope",
  },
] as const;

const verdict = [
  {
    title: "Keep",
    items: ["The existing IdP", "The audit log", "Partner admin can remove a user"],
  },
  {
    title: "Change",
    items: ["Shared passwords end", "No new user table", "A session ends within 5 minutes of removal"],
  },
  {
    title: "Stop",
    items: ["Custom auth", "Magic links", "Partner self-signup"],
  },
] as const;

export function LeadPage() {
  const pillar = getPillar("lead");
  const offer = getOffer("architecture-review");
  const faqs = pillar?.faqs ?? [];
  const related = [
    ...(pillar?.related ?? []).flatMap((slug) => {
      const item = getPillar(slug);
      return item ? [{ href: pillarPath(slug), label: item.name }] : [];
    }),
    { href: "/offers", label: "All starter offers" },
  ];

  return (
    <>
      <JsonLd
        data={practiceJsonLd({
          path: "/lead",
          name: "Fractional CTO and architecture review",
          serviceType: "Technical leadership",
          description: LEAD_DEFINITION,
          crumbs,
          faqs,
          offers: [offer],
        })}
      />
      <InkHero
        crumbs={crumbs}
        kicker={LEAD_KICKER}
        title={LEAD_H1}
        sub={LEAD_SUB}
        cta={LEAD_CTA}
        ctaHref={`#${offer.slug}`}
        secondary={{ href: "#verdict", label: "Read the verdict" }}
        visualText={LEAD_VISUAL_TEXT}
        desktop={
          <GraphiteSlab>
            <DesignFrame width={820} height={540}>
              <SpecPrCanvas />
            </DesignFrame>
          </GraphiteSlab>
        }
        mobile={<SpecPrStack />}
      />

      <section aria-labelledby="seats-heading" className="bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">Lead</p>
          <h2 id="seats-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.75rem)]">
            Three seats
          </h2>
          <ul className="mt-12 grid gap-10 lg:grid-cols-3">
            {seats.map((seat) => (
              <li key={seat.title}>
                <article className="flex min-h-72 flex-col border border-stone bg-[#14110f] text-bone">
                  <header className="border-b border-white/10 px-4 py-3">
                    <p className="font-mono text-[11px] text-bone/55">{seat.file}</p>
                  </header>
                  <pre className="flex-1 p-4 font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap text-[#e9dfcf]">{seat.body}</pre>
                </article>
                <h3 className="mt-4 text-xl font-medium tracking-tight">{seat.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-body">{seat.line}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="verdict" aria-labelledby="verdict-heading" className="scroll-mt-24 border-t border-stone bg-[#100e0c] text-bone">
        <Container className="py-16 lg:py-24">
          <p className="font-mono text-[12px] tracking-[0.1em] text-amber uppercase">Lead</p>
          <h2 id="verdict-heading" className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[0.96] font-medium tracking-[-0.04em]">
            The verdict
          </h2>
          <article className="mt-10 border border-white/10 bg-[#f4f1ec] text-[#14110f] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#14110f]/10 px-5 py-5 sm:px-8">
              <div>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#5e5a55] uppercase">Partner portal · ADR-014</p>
                <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-medium tracking-[-0.03em]">Keep, change, and stop.</p>
              </div>
              <p className="bg-[#d9893b] px-3 py-2 text-sm font-semibold">Approved by tech lead · ADR-014</p>
            </header>
            <div className="grid gap-8 px-5 py-6 sm:px-8 lg:grid-cols-3">
              {verdict.map((column) => (
                <section key={column.title} aria-labelledby={`verdict-${column.title.toLowerCase()}`}>
                  <h3 id={`verdict-${column.title.toLowerCase()}`} className="font-mono text-[12px] tracking-[0.14em] text-[#d9893b] uppercase">
                    {column.title}
                  </h3>
                  <ul className="mt-3 border-t border-[#14110f]/15">
                    {column.items.map((item) => (
                      <li key={item} className="border-b border-[#14110f]/15 py-3 text-base leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </article>
        </Container>
      </section>

      <section className="border-t border-stone bg-bone">
        <Container>
          <OfferDetail offer={offer} heading="h2" />
        </Container>
      </section>

      <PracticeFaq name="Lead" faqs={faqs} related={related} />
      <AmberClose title={LEAD_CTA} cta={LEAD_CTA} />
    </>
  );
}
