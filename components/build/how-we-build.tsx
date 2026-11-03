import { Container } from "@/components/container";
import { engagementSteps } from "@/lib/site";

const briefs = ["If it is not a fit, you hear that.", "A named first step. The fee is credited if you continue.", "Scope and price, approved before work starts.", "Hosting, maintenance, and the next change."];

export function HowWeBuild() {
  return (
    <section id="how-we-build" aria-labelledby="how-heading" className="scroll-mt-24 border-t border-bone/15 bg-ink text-bone">
      <Container className="py-20 lg:py-24">
        <p className="font-mono text-[12px] tracking-[0.1em] text-bone/60 uppercase">07 / How we build</p>
        <h2 id="how-heading" className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,4vw,3.5rem)] leading-[0.94] font-medium tracking-[-0.04em]">
          One person scopes it and builds it.
        </h2>
        <ol className="mt-14 grid gap-8 md:grid-cols-4">
          {engagementSteps.map((step, index) => (
            <li key={step.title} className="border-t border-bone/20 pt-4">
              <p className="font-mono text-[12px] tracking-[0.1em] text-amber">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-medium tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-bone/70">{briefs[index]}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 font-mono text-[12px] tracking-[0.1em] text-bone/55 uppercase">
          Senior US-based developers · Competitive rates · You own the code
        </p>
      </Container>
    </section>
  );
}
