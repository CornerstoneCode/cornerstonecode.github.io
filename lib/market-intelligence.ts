import shotFiles from "@/lib/market-shots.generated.json";

export const MARKET_INTELLIGENCE_PATH = "/work/market-intelligence";

export const MARKET_INTELLIGENCE_TITLE = "Construction Market Intelligence";

export const MARKET_INTELLIGENCE_SUMMARY =
  "I built Construction Market Intelligence, a private read-only workspace for public construction. The code is not public.";

export const MARKET_INTELLIGENCE_LEAD =
  "It turns federal procurement and public economic data into a map, tables, and a cited analyst note, so a pursuit lead can see where work was awarded, what is open, and where a trade looks thin relative to local capacity.";

export const MARKET_INTELLIGENCE_BAND =
  "A private read-only workspace I built for public construction. The code is not public.";

export const EXAMPLE_DATA_CAPTION = "Figures shown are example data.";

export const MARKET_OG = {
  url: "/images/market-intelligence/og.png",
  width: 1200,
  height: 630,
  alt: "Construction Market Intelligence, selected work by Mike Gotfryd. The United States map is open with the Copilot drawer. The conversation is example data.",
} as const;

type ShotFile = {
  width: number;
  height: number;
  widths: number[];
};

const files = shotFiles as Record<string, ShotFile>;

const example = "Figures shown are example data.";

export const marketShots = {
  hero: {
    alt: `Construction Market Intelligence United States map in a straight-on window, with the Copilot drawer open on the right. The example conversation asks where public hospital HVAC awards cluster and where local trade capacity looks thin. ${example}`,
    ...files.hero,
  },
  overview: {
    alt: `Construction Market Intelligence overview in a browser window: filters, summary counts, a map of obligations by state, and a list of top states. ${example}`,
    ...files.overview,
  },
  trade: {
    alt: `Trade mix in a browser window. A sunburst of obligations by industry sits beside a ranked list of trades. ${example}`,
    ...files.trade,
  },
  notices: {
    alt: `Open notices in a browser window. Summary counts sit above a calendar of posted notices and a table of solicitations. ${example}`,
    ...files.notices,
  },
  advisor: {
    alt: `Copilot panel open on the notices page, in a browser window. The answer includes tool chips and a citation. ${example}`,
    ...files.advisor,
  },
  forecast: {
    alt: `Bid forecast in a browser window, with a verification popover open on a pursuit brief. ${example}`,
    ...files.forecast,
  },
  "kpi-obligated": {
    alt: `Close view of the Obligated summary card. ${example}`,
    ...files["kpi-obligated"],
  },
  "kpi-contractors": {
    alt: `Close view of the Contractors summary card. ${example}`,
    ...files["kpi-contractors"],
  },
  "kpi-notices": {
    alt: `Close view of the Open notices summary card. ${example}`,
    ...files["kpi-notices"],
  },
  "kpi-due": {
    alt: `Close view of the Due in 30 days summary card. ${example}`,
    ...files["kpi-due"],
  },
  map: {
    alt: `Close view of the obligations map of the United States, with the scale from low to high. ${example}`,
    ...files.map,
  },
  texas: {
    alt: `Close view of the Texas panel opened from the map, with obligations, award actions, open notices, rank, and share of total. ${example}`,
    ...files.texas,
  },
  donut: {
    alt: `Close view of the trade mix sunburst, with industry groups around a total for all trades. ${example}`,
    ...files.donut,
  },
  calendar: {
    alt: `Close view of the notice calendar, a heatmap of SAM.gov notices posted per day. ${example}`,
    ...files.calendar,
  },
  citations: {
    alt: `Close view of a copilot answer: tool chips for a knowledge base search and FEMA disaster declarations, a small table, and a citation to an in-app record. ${example}`,
    ...files.citations,
  },
  checks: {
    alt: `Close view of the verification popover on a pursuit brief. The checks cover structure, citations, numbers, and confident wording. ${example}`,
    ...files.checks,
  },
} as const;

export type MarketShotId = keyof typeof marketShots;

export const kpiShots = ["kpi-obligated", "kpi-contractors", "kpi-notices", "kpi-due"] as const satisfies readonly MarketShotId[];
