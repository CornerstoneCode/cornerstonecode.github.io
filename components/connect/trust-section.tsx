import { Container } from "@/components/container";
import { comparisonColumns, comparisonRows, trustPoints } from "@/lib/connect";

export function TrustSection() {
  return (
    <section aria-labelledby="trust-heading" className="bg-bone">
      <Container className="py-16 lg:py-24">
        <p className="kicker text-body">Practice</p>
        <h2 id="trust-heading" className="display rise-in mt-4 max-w-xl text-[clamp(2.2rem,4.5vw,4rem)]">
          How it is built
        </h2>
        <ul className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {trustPoints.map((point) => (
            <li key={point.title} className="rise-in border-t border-stone pt-5">
              <h3 className="text-lg font-medium tracking-tight">{point.title}</h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-body">{point.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-24">
          <h3 className="text-2xl font-medium tracking-tight">Zapier, iPaaS, or custom</h3>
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
