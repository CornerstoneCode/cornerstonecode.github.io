import { Container } from "@/components/container";
import { engagementSteps, RETAINER_NOTE } from "@/lib/site";

export function EngagementPath() {
  return (
    <section id="how-we-work" aria-labelledby="engage-heading" className="on-ink relative scroll-mt-24 overflow-hidden bg-raised text-bone">
      <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
      <Container className="relative py-10 lg:py-14">
        <p className="kicker">Engagement</p>
        <h2 id="engage-heading" className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] text-balance">
          How an engagement works
        </h2>
        <ol className="relative mt-8 grid gap-3 lg:grid-cols-4">
          <li aria-hidden="true" className="pointer-events-none absolute left-[8%] right-[8%] top-7 hidden h-px bg-amber-seam lg:block" />
          {engagementSteps.map((step, index) => (
            <li key={step.title} className="card-rule relative border border-ink-line bg-ink-card p-5">
              <span className="kicker">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{step.detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-w-3xl text-sm leading-relaxed text-mist">{RETAINER_NOTE}</p>
      </Container>
    </section>
  );
}
