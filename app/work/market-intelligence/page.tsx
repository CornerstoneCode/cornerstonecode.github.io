import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MarketFigure } from "@/components/market-figure";
import { pageJsonLd } from "@/lib/json-ld";
import {
  MARKET_INTELLIGENCE_LEAD,
  MARKET_INTELLIGENCE_PATH,
  MARKET_INTELLIGENCE_SUMMARY,
  MARKET_INTELLIGENCE_TITLE,
} from "@/lib/market-intelligence";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Selected work", path: "/#selected-work" },
  { name: MARKET_INTELLIGENCE_TITLE, path: MARKET_INTELLIGENCE_PATH },
];

const sectionHeading = "text-2xl font-medium tracking-tight text-balance sm:text-3xl";

export const metadata = pageMetadata({
  title: MARKET_INTELLIGENCE_TITLE,
  description: `${MARKET_INTELLIGENCE_SUMMARY} ${MARKET_INTELLIGENCE_LEAD}`,
  path: MARKET_INTELLIGENCE_PATH,
});

export default function MarketIntelligencePage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          crumbs,
          firm: true,
          extra: [
            {
              "@type": "CreativeWork",
              "@id": absoluteUrl(`${MARKET_INTELLIGENCE_PATH}#work`),
              name: MARKET_INTELLIGENCE_TITLE,
              description: `${MARKET_INTELLIGENCE_SUMMARY} ${MARKET_INTELLIGENCE_LEAD}`,
              url: absoluteUrl(MARKET_INTELLIGENCE_PATH),
              author: { "@id": absoluteUrl("/#principal") },
            },
          ],
        })}
      />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Selected work</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-balance">{MARKET_INTELLIGENCE_TITLE}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{MARKET_INTELLIGENCE_SUMMARY}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{MARKET_INTELLIGENCE_LEAD}</p>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="overview-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="overview-heading" className={sectionHeading}>
            What it shows
          </h2>
          <MarketFigure id="overview" />
          <MarketFigure id="trade-mix" />
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="copilot-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="copilot-heading" className={sectionHeading}>
            Copilot
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            An orchestrator agent with three specialists (knowledge base, bid forecast, and federal market data), provisioned
            on Azure AI Foundry. Answers stream with citations linking to in-app records or source URLs. Tool chips show
            each specialist call.
          </p>
          <MarketFigure id="advisor" />
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="forecast-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="forecast-heading" className={sectionHeading}>
            Bid forecast
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Scout, Forecaster, and Strategist agents write a pursuit brief. A deterministic Autograder then checks it in
            code. Every number must match the forecast facts. Every point must cite an in-scope source. Confident wording
            is allowed only with a proven backtest. There are no promises. The model never grades itself. If the checks
            fail, the UI shows an unverified template.
          </p>
          <MarketFigure id="forecast" />
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="checks-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="checks-heading" className={sectionHeading}>
            Evaluations and data
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            A 16-case golden set scores routing, tool allow lists, and LLM-judged quality, with thresholds that fail the
            run. A read-only .NET MCP server exposes the API tools to the agents.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Queue-driven .NET ingestion loads public sources, including SAM.gov, USAspending, Census, FRED, BLS, OpenFEMA,
            Grants.gov, BEA, and SEC EDGAR, into an Azure SQL reporting mart.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Stack: .NET, Aspire, Azure AI Foundry, Azure AI Search, Azure SQL with Entra only, React, TypeScript, Tailwind,
            MapLibre, deck.gl, and ECharts.
          </p>
          <p className="mt-8">
            <Link href="/#selected-work" className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
              Back to selected work
            </Link>
          </p>
          <div className="mt-1">
            <TextLink href="/#projects">Open source</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
