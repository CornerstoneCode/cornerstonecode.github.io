import { Container } from "@/components/container";
import { buildComparison, buyWhen } from "@/lib/build";

export function BuildVsBuy() {
  return (
    <section id="build-vs-buy" aria-labelledby="compare-heading" className="scroll-mt-24 border-t border-line bg-bone text-copy">
      <Container className="py-12 lg:py-16">
        <p className="kicker">Build and buy</p>
        <h2 id="compare-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)] text-balance">
          Build versus buy.
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-body">
          Buy what everyone can buy. Build what only you should have.
        </p>

        <div className="mt-14 hidden md:grid md:grid-cols-[auto_1.1fr_1fr_1.15fr]">
          <div className="border-b border-line py-4" />
          <div className="border-b border-line py-4" />
          <div className="border-b border-line px-4 py-4">
            <p className="kicker kicker-quiet">Buy</p>
          </div>
          <div className="border-b border-bronze bg-paper px-4 py-4">
            <p className="kicker">Build</p>
          </div>
          {buildComparison.map((row, index) => (
            <div key={row.topic} className="contents">
              <div className="border-b border-line py-5 pr-4 font-mono text-[12px] tracking-[0.08em] text-muted">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="border-b border-line py-5 pr-6 text-base font-medium">{row.topic}</div>
              <div className="border-b border-line px-4 py-5 text-sm leading-relaxed text-body">{row.buy}</div>
              <div className="border-b border-bronze bg-paper px-4 py-5 text-sm leading-relaxed">{row.build}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 md:hidden">
          {buildComparison.map((row, index) => (
            <article key={row.topic} className="border-t border-line py-5">
              <p className="kicker kicker-quiet">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-lg font-medium tracking-tight">{row.topic}</h3>
              <p className="mt-3 text-sm leading-relaxed text-body">Buy. {row.buy}</p>
              <p className="mt-2 border-l-2 border-bronze pl-3 text-sm leading-relaxed">Build. {row.build}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 max-w-xl border-t border-line pt-10">
          <h3 className="text-xl font-medium tracking-tight">When we&apos;ll tell you to buy</h3>
          <ol className="mt-6 space-y-4">
            {buyWhen.map((line, index) => (
              <li key={line} className="flex gap-4 text-base leading-relaxed">
                <span className="kicker kicker-quiet pt-1">{String(index + 1).padStart(2, "0")}</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
