import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MarketEvalInspector } from "@/components/market-eval-inspector";
import { MarketHero } from "@/components/market-hero";
import { MarketPair, MarketShot } from "@/components/market-shot";
import { pageJsonLd } from "@/lib/json-ld";
import {
  EXAMPLE_DATA_CAPTION,
  kpiShots,
  MARKET_INTELLIGENCE_LEAD,
  MARKET_INTELLIGENCE_PATH,
  MARKET_INTELLIGENCE_SUMMARY,
  MARKET_INTELLIGENCE_TITLE,
  MARKET_OG,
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
  image: MARKET_OG,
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
              image: absoluteUrl(MARKET_OG.url),
              author: { "@id": absoluteUrl("/#principal") },
            },
          ],
        })}
      />
      <section className="on-ink bg-ink text-bone">
        <Container wide className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Selected work</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-balance">{MARKET_INTELLIGENCE_TITLE}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{MARKET_INTELLIGENCE_SUMMARY}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{MARKET_INTELLIGENCE_LEAD}</p>
          <div className="mt-10">
            <MarketHero />
          </div>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="overview-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="overview-heading" className={sectionHeading}>
            What it shows
          </h2>
          <figure className="mt-8">
            <MarketShot id="overview" sizes="(min-width: 1024px) 64rem, 100vw" />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {kpiShots.map((id) => (
                <li key={id}>
                  <MarketShot id={id} sizes="(min-width: 640px) 32rem, 100vw" />
                </li>
              ))}
            </ul>
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <MarketShot id="map" sizes="(min-width: 1024px) 40rem, 100vw" />
                <p className="mt-3 text-sm leading-relaxed text-body">Obligations by state.</p>
              </div>
              <div className="lg:col-span-5">
                <MarketShot id="texas" sizes="(min-width: 1024px) 26rem, 100vw" />
                <p className="mt-3 text-sm leading-relaxed text-body">One state, opened from the map.</p>
              </div>
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-body">Overview. {EXAMPLE_DATA_CAPTION}</figcaption>
          </figure>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="trade-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="trade-heading" className={sectionHeading}>
            Trade mix
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Obligations grouped by industry. The chart and the ranked list use the same filters as the overview.
          </p>
          <MarketPair
            frame="trade"
            callout="donut"
            calloutCaption="Industry groups in the current filters."
            caption={`Trade mix. ${EXAMPLE_DATA_CAPTION}`}
          />
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="notices-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="notices-heading" className={sectionHeading}>
            Open notices
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Active SAM.gov solicitations for the trade and geography on the page. The calendar shows which days notices were posted.
          </p>
          <figure className="mt-8">
            <MarketShot id="notices" sizes="(min-width: 1024px) 64rem, 100vw" />
            <div className="mt-5">
              <MarketShot id="calendar" sizes="(min-width: 1024px) 64rem, 100vw" />
              <p className="mt-3 text-sm leading-relaxed text-body">Days notices were posted.</p>
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-body">Open notices. {EXAMPLE_DATA_CAPTION}</figcaption>
          </figure>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="copilot-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="copilot-heading" className={sectionHeading}>
            Copilot
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Versioned prompt agents run as an orchestrator and three specialists: knowledge base, bid forecast, and federal
            market data. The orchestrator routes each question over the A2A protocol or a direct call. A read-only .NET MCP
            server exposes allow-listed tools to each specialist. Answers stream with citations linking to in-app records or
            source URLs. Tool chips show each specialist call.
          </p>
          <MarketPair
            frame="advisor"
            callout="citations"
            calloutCaption="Tool chips name the specialist calls, and the citation points at an in-app record."
            caption={`Copilot answer with citations. ${EXAMPLE_DATA_CAPTION}`}
          />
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
          <MarketPair
            frame="forecast"
            callout="checks"
            calloutCaption="Verification checks on the pursuit brief."
            caption={`Bid forecast and verification. ${EXAMPLE_DATA_CAPTION}`}
          />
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
          <MarketEvalInspector />
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-body">
            Queue-driven .NET ingestion loads public sources, including SAM.gov, USAspending, Census, FRED, BLS, OpenFEMA,
            Grants.gov, BEA, and SEC EDGAR, into an Azure SQL reporting mart.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Stack: versioned prompt agents, orchestrator and three specialists, A2A protocol, read-only .NET MCP server,
            deterministic Autograder, managed identity, Key Vault, .NET, Aspire, Azure AI Search, Azure SQL with Entra
            only, React, TypeScript, Tailwind, MapLibre, deck.gl, and ECharts.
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
