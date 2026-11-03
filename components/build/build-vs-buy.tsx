import { Container } from "@/components/container";
import { buildComparison, whyBuild } from "@/lib/build";

export function BuildVsBuy() {
  return (
    <section id="build-vs-buy" aria-labelledby="compare-heading" className="scroll-mt-24 border-t border-stone bg-bone">
      <Container className="py-20 lg:py-28">
        <p className="kicker text-body">Build vs buy</p>
        <h2 id="compare-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          Build, or buy.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
          Buy what the market already shares. Build the workflow that is yours.
        </p>

        <div className="mt-14 overflow-hidden border border-stone">
          <div className="hidden grid-cols-[1.15fr_1fr_1.15fr] md:grid">
            <div className="border-b border-stone bg-bone px-5 py-4" />
            <div className="border-b border-l border-stone px-5 py-4">
              <p className="kicker text-body">Buy</p>
              <p className="mt-2 text-lg font-medium tracking-tight">Off the shelf</p>
            </div>
            <div className="border-b border-l border-amber bg-ink px-5 py-4 text-bone">
              <p className="kicker text-amber">Build</p>
              <p className="mt-2 text-lg font-medium tracking-tight">Custom software</p>
            </div>
            {buildComparison.map((row) => (
              <div key={row.topic} className="contents">
                <div className="border-b border-stone px-5 py-4 text-sm font-medium">{row.topic}</div>
                <div className="border-b border-l border-stone px-5 py-4 text-sm leading-relaxed text-body">{row.buy}</div>
                <div className="border-b border-l border-amber/40 bg-ink px-5 py-4 text-sm leading-relaxed text-bone">{row.build}</div>
              </div>
            ))}
          </div>

          <div className="md:hidden">
            {buildComparison.map((row) => (
              <article key={row.topic} className="border-b border-stone px-4 py-4 last:border-b-0">
                <h3 className="text-sm font-medium">{row.topic}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  <span className="kicker mr-2 text-body">Buy</span>
                  {row.buy}
                </p>
                <p className="mt-2 text-sm leading-relaxed">
                  <span className="kicker mr-2">Build</span>
                  {row.build}
                </p>
              </article>
            ))}
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-body">
          Email and payroll are better bought. The workflow that is yours is better built.
        </p>

        <h3 className="mt-16 text-2xl font-medium tracking-tight">Why build</h3>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {whyBuild.map((line, index) => (
            <li key={line} className="flex gap-4 border-t border-stone pt-4">
              <span className="kicker text-body">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-base leading-relaxed">{line}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
