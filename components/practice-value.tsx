import { Container } from "@/components/container";

const points = [
  {
    title: "Senior-led work.",
    detail: "The person who designs the system is the person who builds it.",
  },
  {
    title: "A named scope, then a quote.",
    detail: "Each starter offer is a fixed scope. The quote depends on the systems and the work, and you receive it after a call.",
  },
  {
    title: "You approve the next step.",
    detail: "Nothing continues past the work you agreed to. If you continue within 60 days, the fee for that step is credited toward the next phase.",
  },
] as const;

export function PracticeValue({ tone = "bone" }: { tone?: "bone" | "ink" }) {
  const shell = tone === "ink" ? "on-ink bg-ink text-bone" : "bg-bone text-copy";
  const quiet = tone === "ink" ? "text-mist" : "text-body";
  const rule = tone === "ink" ? "border-ink-line" : "border-line";

  return (
    <section aria-labelledby="value-heading" className={shell}>
      <Container className="py-16 lg:py-24">
        <p className="kicker">Fees</p>
        <h2 id="value-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)] text-balance">
          A fixed scope, then a quote.
        </h2>
        <ul className="mt-10 grid gap-8 lg:grid-cols-3">
          {points.map((point, index) => (
            <li key={point.title} className={`border-t ${rule} pt-5`}>
              <p className="kicker kicker-quiet">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight">{point.title}</h3>
              <p className={`mt-3 text-base leading-relaxed ${quiet}`}>{point.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
