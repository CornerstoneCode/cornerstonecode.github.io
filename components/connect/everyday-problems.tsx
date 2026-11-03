import { Container } from "@/components/container";
import { everydayProblems } from "@/lib/connect";

export function EverydayProblems() {
  return (
    <section id="problems" aria-labelledby="problems-heading" className="scroll-mt-24 bg-bone">
      <Container className="py-16 lg:py-24">
        <p className="kicker text-body">The work</p>
        <h2 id="problems-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          What is actually broken?
        </h2>
        <ol className="mt-12 border-t border-stone">
          {everydayProblems.map((item, index) => (
            <li key={item.problem} className="grid gap-4 border-b border-stone py-8 md:grid-cols-12 md:gap-8">
              <p className="kicker text-body md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
              <p className="text-xl font-medium leading-snug tracking-tight md:col-span-5">{item.problem}</p>
              <div className="md:col-span-6">
                <p className="kicker text-body">What fixing it looks like</p>
                <p className="mt-3 text-base leading-relaxed text-body">{item.fix}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
