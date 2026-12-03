import type { ReactNode } from "react";
import { DesignFrame, GraphiteSlab } from "@/components/slab/graphite-slab";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { OfferDetail } from "@/components/offer-card";
import { AgentCanvas, AgentStack, ApprovalCrop, AuditCrop, CostCrop, EvalCrop, LimitCrop } from "@/components/ai/agent-run";
import { InkHero } from "@/components/practice/ink-hero";
import { AmberClose, PracticeFaq } from "@/components/practice/practice-end";
import { AI_CTA, AI_DEFINITION, AI_H1, AI_KICKER, AI_SUB, AI_VISUAL_TEXT } from "@/lib/ai";
import { practiceJsonLd } from "@/lib/json-ld";
import { getOffer } from "@/lib/offers";
import { getPillar } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "AI", path: "/ai" },
];

const controls: readonly { title: string; detail: string; node: ReactNode }[] = [
  { title: "Evaluation set", detail: "A set of cases, so a later change can be judged.", node: <EvalCrop /> },
  { title: "Approval rule", detail: "A write waits for a person.", node: <><LimitCrop /><ApprovalCrop /></> },
  { title: "Audit log", detail: "Proposal, approval, and the write.", node: <AuditCrop /> },
  { title: "Cost limit", detail: "The run, and the daily line.", node: <CostCrop /> },
];

export function AiPage() {
  const pillar = getPillar("ai");
  const readiness = getOffer("ai-readiness");
  const pilot = getOffer("agent-pilot");
  const faqs = pillar?.faqs ?? [];
  const doors = pillar?.doors ?? [];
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
          path: "/ai",
          name: "AI agents and applied AI",
          serviceType: "Applied AI",
          description: AI_DEFINITION,
          crumbs,
          faqs,
          offers: [readiness, pilot],
        })}
      />
      <InkHero
        crumbs={crumbs}
        kicker={AI_KICKER}
        title={AI_H1}
        sub={AI_SUB}
        cta={AI_CTA}
        ctaHref={`#${pilot.slug}`}
        secondary={{ href: "#controls", label: "The four controls" }}
        visualText={AI_VISUAL_TEXT}
        desktop={
          <GraphiteSlab>
            <DesignFrame width={820} height={540}>
              <AgentCanvas />
            </DesignFrame>
          </GraphiteSlab>
        }
        mobile={<AgentStack />}
      />

      <section id="controls" aria-labelledby="controls-heading" className="scroll-mt-24 bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">AI</p>
          <h2 id="controls-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.75rem)]">
            Four controls
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">An evaluation set, an approval rule, an audit log, and a cost limit.</p>
          <ul className="mt-10 grid items-stretch gap-4 md:grid-cols-2">
            {controls.map((control) => (
              <li key={control.title} className="flex flex-col border border-stone bg-bone">
                <div className="border-b border-stone bg-[#100e0c]">{control.node}</div>
                <div className="flex-1 px-4 py-4">
                  <h3 className="text-xl font-medium tracking-tight">{control.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{control.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="doors-heading" className="border-t border-stone bg-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">AI</p>
          <h2 id="doors-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.4vw,3.75rem)]">
            Two doors
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            {doors.map((door) => (
              <article key={door.title} className="border-t border-ink pt-6">
                <h3 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,3vw,2.6rem)] leading-none font-medium tracking-[-0.04em]">{door.title}</h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-body">{door.lede}</p>
                <ul className="mt-6 border-t border-stone">
                  {door.items.map((item) => (
                    <li key={item} className="border-b border-stone py-3 text-base leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone bg-bone">
        <Container>
          <OfferDetail offer={readiness} heading="h2" index={0} />
          <OfferDetail offer={pilot} heading="h2" index={1} />
        </Container>
      </section>

      <PracticeFaq name="AI" faqs={faqs} related={related} />
      <AmberClose title={AI_CTA} cta={AI_CTA} />
    </>
  );
}
