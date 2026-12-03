import { DesignFrame, GraphiteSlab } from "@/components/slab/graphite-slab";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { OfferDetail } from "@/components/offer-card";
import { OrderCanvas, OrderStack } from "@/components/modernize/order-record";
import { InkHero } from "@/components/practice/ink-hero";
import { AmberClose, PracticeFaq } from "@/components/practice/practice-end";
import { harborOrder } from "@/lib/art/harbor-order";
import { practiceJsonLd } from "@/lib/json-ld";
import {
  MODERNIZE_CTA,
  MODERNIZE_DEFINITION,
  MODERNIZE_H1,
  MODERNIZE_KICKER,
  MODERNIZE_SUB,
  MODERNIZE_VISUAL_TEXT,
  pieceFrames,
} from "@/lib/modernize";
import { getOffer } from "@/lib/offers";
import { getPillar } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Modernize", path: "/modernize" },
];

const kept = [
  {
    label: "Code",
    file: "orders/total.ts",
    body: `function orderTotal(lines) {\n  let sum = 0\n  for (const line of lines) {\n    sum += line.amount\n  }\n  return sum\n}\n\n// ${harborOrder.so}\n// ${harborOrder.totalPlain}`,
  },
  {
    label: "Documentation",
    file: "docs/order-entry.md",
    body: "# Order entry\n\nOE210 maintains one sales order.\nThe total is the sum of the lines.\nPO, terms, and ship-to stay on it.",
  },
  {
    label: "Release pipeline",
    file: "release",
    body: "1  Build\n2  Check\n3  Ship\n\nThe same way, each time.\nSO-048213",
  },
  {
    label: "Hosting",
    file: "order-entry",
    body: "Running\n\nHosted.\nLooked after.",
  },
] as const;

export function ModernizePage() {
  const pillar = getPillar("modernize");
  const offer = getOffer("legacy-health-check");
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
          path: "/modernize",
          name: "Legacy application modernization and hosting",
          serviceType: "Legacy application modernization",
          description: MODERNIZE_DEFINITION,
          crumbs,
          faqs,
          offers: [offer],
        })}
      />
      <InkHero
        crumbs={crumbs}
        kicker={MODERNIZE_KICKER}
        title={MODERNIZE_H1}
        sub={MODERNIZE_SUB}
        cta={MODERNIZE_CTA}
        ctaHref={`#${offer.slug}`}
        secondary={{ href: "#one-piece", label: "One piece at a time" }}
        visualText={MODERNIZE_VISUAL_TEXT}
        desktop={
          <GraphiteSlab>
            <DesignFrame width={820} height={540}>
              <OrderCanvas seam={44} />
            </DesignFrame>
          </GraphiteSlab>
        }
        mobile={<OrderStack />}
      />

      <section id="one-piece" aria-labelledby="pieces-heading" className="scroll-mt-24 bg-[#100e0c] text-bone">
        <Container className="pt-16 lg:pt-24">
          <p className="font-mono text-[12px] tracking-[0.1em] text-amber uppercase">Modernize</p>
          <h2 id="pieces-heading" className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[0.96] font-medium tracking-[-0.04em]">
            One piece at a time
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/80">The same order. The seam moves until the terminal is gone.</p>
        </Container>
        <div className="mt-10 overflow-x-auto pb-16 lg:pb-24" aria-hidden="true">
          <ol className="flex w-max gap-4 px-5 sm:px-8 xl:mx-auto xl:w-full xl:max-w-[1440px] xl:px-14">
            {pieceFrames.map((frame) => (
              <li key={frame.id} className="w-[78vw] max-w-[280px] shrink-0 xl:w-auto xl:max-w-none xl:flex-1">
                <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-bone/50">{frame.id}</p>
                <div className="border border-white/10 bg-[#100e0c] shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
                  <div className="h-px bg-gradient-to-r from-[#f7f1e8] via-white/25 to-transparent" />
                  <DesignFrame width={820} height={540}>
                    <OrderCanvas seam={frame.seam} />
                  </DesignFrame>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="keep-heading" className="bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">Modernize</p>
          <h2 id="keep-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.75rem)]">
            What you keep
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {kept.map((item) => (
              <li key={item.label} className="flex min-h-64 flex-col border border-stone bg-[#14110f] text-bone">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <p className="truncate font-mono text-[11px] text-bone/55">{item.file}</p>
                  <p className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-amber uppercase">{item.label}</p>
                </div>
                <pre className="flex-1 p-4 font-mono text-[12.5px] leading-relaxed whitespace-pre-wrap text-[#e9dfcf]">{item.body}</pre>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-stone bg-bone">
        <Container>
          <OfferDetail offer={offer} heading="h2" />
        </Container>
      </section>

      <PracticeFaq name="Modernize" faqs={faqs} related={related} />
      <AmberClose title={MODERNIZE_CTA} cta={MODERNIZE_CTA} />
    </>
  );
}
