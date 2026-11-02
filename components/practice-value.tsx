import { Container } from "@/components/container";

const points = [
  {
    title: "Senior, US-based developers.",
    detail: "The person who designs the system is the person who builds it, in the United States.",
  },
  {
    title: "Competitive, fair rates — often well below agency pricing.",
    detail: "You get a fixed quote after a free call. The number depends on the scope.",
  },
  {
    title: "We earn your business one project at a time.",
    detail: "You approve each scope. Nothing carries you past the work you said yes to.",
  },
] as const;

export function PracticeValue({ tone = "bone" }: { tone?: "bone" | "ink" | "amber" }) {
  const shell =
    tone === "ink" ? "on-ink bg-ink text-bone" : tone === "amber" ? "bg-amber text-ink" : "bg-bone text-ink";
  const quiet = tone === "ink" ? "text-bone/80" : "text-ink";
  const rule = tone === "ink" ? "border-bone/15" : "border-ink/15";
  const kicker = tone === "ink" ? "text-amber" : tone === "amber" ? "text-ink" : "text-body";

  return (
    <section aria-labelledby="value-heading" className={shell}>
      <Container className="py-16 lg:py-24">
        <p className={`kicker ${kicker}`}>How we charge</p>
        <h2 id="value-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          Plain terms.
        </h2>
        <ul className="mt-10 grid gap-8 lg:grid-cols-3">
          {points.map((point, index) => (
            <li key={point.title} className={`border-t ${rule} pt-5`}>
              <p className={`kicker ${kicker}`}>{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight">{point.title}</h3>
              <p className={`mt-3 text-base leading-relaxed ${quiet}`}>{point.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
