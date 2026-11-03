import Link from "next/link";
import { Container } from "@/components/container";
import { connectProblems } from "@/lib/connect";

const shells = ["on-ink bg-ink text-bone", "bg-bone text-ink", "on-ink bg-ink text-bone", "bg-amber text-ink", "bg-bone text-ink", "on-ink bg-ink text-bone"] as const;

export function ProblemSections() {
  return (
    <>
      <nav aria-label="Kinds of integration work" className="border-t border-stone bg-bone">
        <Container className="py-6">
          <ol className="flex flex-wrap gap-x-5 gap-y-2">
            {connectProblems.map((problem, index) => (
              <li key={problem.id}>
                <a href={`#${problem.id}`} className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-stone underline-offset-4 hover:decoration-amber">
                  {String(index + 1).padStart(2, "0")} {problem.kicker}
                </a>
              </li>
            ))}
          </ol>
        </Container>
      </nav>
      {connectProblems.map((problem, index) => {
        const shell = shells[index] ?? shells[0];
        const quiet = shell.includes("bg-ink") ? "text-bone/80" : "text-ink";
        const rule = shell.includes("bg-ink") ? "border-bone/20" : "border-ink/15";
        const kicker = shell.includes("bg-amber") ? "text-ink" : shell.includes("bg-ink") ? "text-amber" : "text-body";
        return (
          <section key={problem.id} id={problem.id} aria-labelledby={`${problem.id}-heading`} className={`scroll-mt-24 ${shell}`}>
            <Container className="grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
              <div className="lg:col-span-5">
                <p className={`kicker ${kicker}`}>
                  {String(index + 1).padStart(2, "0")} — {problem.kicker}
                </p>
                <h2 id={`${problem.id}-heading`} className="display mt-4 text-[clamp(2rem,4vw,3.5rem)]">
                  {problem.question}
                </h2>
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-lg leading-relaxed">{problem.lede}</p>
                <ul className={`mt-6 border-t ${rule}`}>
                  {problem.points.map((point) => (
                    <li key={point} className={`border-b ${rule} py-3 text-base leading-relaxed ${quiet}`}>
                      {point}
                    </li>
                  ))}
                </ul>
                {problem.href && problem.hrefLabel ? (
                  <p className="mt-6">
                    <Link href={problem.href} className={`inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 ${shell.includes("bg-ink") ? "decoration-bone/40 hover:decoration-amber" : "decoration-ink/30 hover:decoration-ink"}`}>
                      {problem.hrefLabel}
                    </Link>
                  </p>
                ) : null}
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
