import { Container } from "@/components/container";
import { comparisonColumns, comparisonRows, trustPoints } from "@/lib/connect";

export function TrustSection() {
  return (
    <section aria-labelledby="trust-heading" className="bg-bone">
      <Container className="py-16 lg:py-24">
        <p className="kicker text-body">How the work is run</p>
        <h2 id="trust-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          How do you keep an integration from failing quietly?
        </h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-2">
          {trustPoints.map((point) => (
            <li key={point.title} className="border-t border-stone pt-4">
              <h3 className="text-xl font-medium tracking-tight">{point.title}</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-body">{point.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h3 className="display text-[clamp(1.8rem,3vw,2.8rem)]">Zapier vs iPaaS vs custom integration</h3>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Use the simplest tool that holds the job. If Zapier or a built-in connector is enough, we will tell you.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] border-t border-stone text-left text-sm leading-relaxed">
              <caption className="sr-only">
                Comparison of Zapier or a similar tool, an iPaaS, and a custom integration. Custom integration is the work on this page.
              </caption>
              <thead>
                <tr className="border-b border-stone">
                  <th scope="col" className="w-[18%] py-3 pr-4 font-medium">
                    <span className="sr-only">Topic</span>
                  </th>
                  {comparisonColumns.map((column, index) => (
                    <th key={column} scope="col" className={`py-3 pr-4 align-bottom font-medium ${index === 2 ? "border-l-2 border-amber pl-4" : ""}`}>
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.topic} className="border-b border-stone">
                    <th scope="row" className="py-4 pr-4 align-top font-medium">
                      {row.topic}
                    </th>
                    {row.cells.map((cell, index) => (
                      <td key={cell} className={`py-4 pr-4 align-top text-body ${index === 2 ? "border-l-2 border-amber pl-4 text-ink" : ""}`}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
}
