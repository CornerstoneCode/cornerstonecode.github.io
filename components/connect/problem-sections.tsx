import Link from "next/link";
import { Container } from "@/components/container";
import { connectProblems } from "@/lib/connect";

export function ProblemSections() {
  return (
    <section aria-labelledby="scope-heading" className="scroll-mt-24 border-t border-stone bg-bone">
      <Container className="py-20 lg:py-28">
        <p className="kicker text-body">Scope</p>
        <h2 id="scope-heading" className="display rise-in mt-4 max-w-xl text-[clamp(2.2rem,4vw,3.5rem)]">
          The work
        </h2>
        <ol className="mt-16 border-t border-stone">
          {connectProblems.map((problem, index) => (
            <li key={problem.id} id={problem.id} className="rise-in scroll-mt-24 border-b border-stone">
              <div className="grid gap-3 py-7 transition-colors duration-200 motion-reduce:transition-none md:grid-cols-12 md:items-baseline md:gap-8 md:py-8 hover:bg-stone/50">
                <p className="kicker text-body md:col-span-2">{String(index + 1).padStart(2, "0")} {problem.kicker}</p>
                <div className="md:col-span-10">
                  <h3 className="text-lg font-medium tracking-tight">{problem.question}</h3>
                  <p className="mt-2 max-w-xl text-base leading-relaxed text-body">{problem.lede}</p>
                  {problem.href && problem.hrefLabel ? (
                    <Link href={problem.href} className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 transition-colors duration-200 hover:decoration-amber motion-reduce:transition-none">
                      {problem.hrefLabel}
                    </Link>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
