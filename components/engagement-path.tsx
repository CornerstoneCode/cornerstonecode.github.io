import { Container } from "@/components/container";
import { engagementSteps, RETAINER_NOTE } from "@/lib/site";

export function EngagementPath() {
  return (
    <section id="how-we-work" aria-labelledby="engage-heading" className="on-ink scroll-mt-24 bg-ink text-bone">
      <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-16 lg:py-24">
        <div className="col-span-12 lg:col-span-4">
          <p className="kicker text-bone/70">Engagement</p>
          <h2 id="engage-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.75rem)]">
            How an engagement works
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-bone/80">{RETAINER_NOTE}</p>
        </div>
        <ol className="col-span-12 lg:col-span-8">
          {engagementSteps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-12 gap-3 border-t border-bone/15 py-5">
              <span className="kicker col-span-12 text-amber md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="col-span-12 text-lg md:col-span-4">{step.title}</h3>
              <p className="col-span-12 text-sm leading-relaxed text-bone/80 md:col-span-7">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
