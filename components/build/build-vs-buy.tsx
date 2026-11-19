import Link from "next/link";
import { Container } from "@/components/container";
import { buildComparison, buyWhen } from "@/lib/build";

export function BuildVsBuy() {
  return (
    <section id="build-vs-buy" aria-labelledby="compare-heading" className="scroll-mt-24 bg-bone text-ink">
      <Container className="py-20 lg:py-28">
        <p className="font-mono text-[12px] tracking-[0.1em] text-body uppercase">06 / Build vs buy</p>
        <h2 id="compare-heading" className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-[clamp(2.6rem,5vw,4.5rem)] leading-[0.92] font-medium tracking-[-0.04em]">
          Honest advice.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">Buy what everyone can buy. Build what only you should have.</p>

        <div className="mt-16">
          <div className="hidden grid-cols-[auto_1.1fr_1fr_1.15fr] md:grid">
            <div className="border-b border-stone py-4" />
            <div className="border-b border-stone py-4" />
            <div className="border-b border-stone px-4 py-4">
              <p className="font-mono text-[12px] tracking-[0.1em] text-body uppercase">Buy</p>
            </div>
            <div className="border-b border-ink px-4 py-4">
              <p className="font-mono text-[12px] tracking-[0.1em] uppercase">Build</p>
            </div>
            {buildComparison.map((row, index) => (
              <div key={row.topic} className="contents">
                <div className="border-b border-stone py-5 pr-4 font-mono text-[12px] tracking-[0.08em] text-body">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="border-b border-stone py-5 pr-6 text-base font-medium">{row.topic}</div>
                <div className="border-b border-stone px-4 py-5 text-sm leading-relaxed text-body">{row.buy}</div>
                <div className="border-b border-ink px-4 py-5 text-sm leading-relaxed">{row.build}</div>
              </div>
            ))}
          </div>
          <div className="md:hidden">
            {buildComparison.map((row, index) => (
              <article key={row.topic} className="border-t border-stone py-5">
                <p className="font-mono text-[12px] tracking-[0.1em] text-body">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-medium tracking-[-0.03em]">{row.topic}</h3>
                <p className="mt-3 text-sm leading-relaxed text-body">Buy. {row.buy}</p>
                <p className="mt-2 text-sm leading-relaxed">Build. {row.build}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-10 border-t border-stone pt-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] tracking-[0.1em] text-body uppercase">When we&apos;ll tell you to buy</p>
            <ol className="mt-6 space-y-4">
              {buyWhen.map((line, index) => (
                <li key={line} className="flex gap-4 text-base leading-relaxed">
                  <span className="font-mono text-[12px] tracking-[0.08em] text-body">{String(index + 1).padStart(2, "0")}</span>
                  {line}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h3 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.5vw,3rem)] leading-[0.95] font-medium tracking-[-0.04em]">
              A straight answer on build vs buy.
            </h3>
            <p className="mt-5 max-w-md text-base leading-relaxed text-body">
              A short conversation. We recommend buying when buying is the right call.
            </p>
            <Link
              href="/contact"
              className="btn-ink mt-8 inline-flex min-h-11 items-center px-5 text-sm font-semibold"
            >
              Get a straight answer on build vs buy
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
