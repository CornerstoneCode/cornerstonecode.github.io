export const MARKET_INTELLIGENCE_PATH = "/work/market-intelligence";

export const MARKET_INTELLIGENCE_TITLE = "Construction Market Intelligence";

export const MARKET_INTELLIGENCE_SUMMARY =
  "I built Construction Market Intelligence, a private read-only workspace for public construction. The code is not public.";

export const MARKET_INTELLIGENCE_LEAD =
  "It turns federal procurement and public economic data into a map, tables, and a cited analyst note, so a pursuit lead can see where work was awarded, what is open, and where a trade looks thin relative to local capacity.";

export const EXAMPLE_DATA_CAPTION = "Figures shown are example data.";

export const marketFigures = [
  {
    id: "overview",
    alt: "Example Construction Market Intelligence overview. A dark dashboard of the United States with a map of obligations by state, summary cards, and filters for trade, work type, and geography. Figures shown are example data.",
    caption: "Overview. Figures shown are example data.",
  },
  {
    id: "forecast",
    alt: "Example bid forecast with a verification popover. The popover lists checks that numbers match the forecast facts, that points cite in-scope sources, and that confident wording requires a proven backtest. Figures shown are example data.",
    caption: "Bid forecast and verification. Figures shown are example data.",
  },
  {
    id: "advisor",
    alt: "Example copilot answer with citations. Tool chips name a knowledge base search and FEMA disaster declarations, and a citation points at an in-app record. Figures shown are example data.",
    caption: "Copilot answer with citations. Figures shown are example data.",
  },
  {
    id: "trade-mix",
    alt: "Example trade mix view. A donut of obligations by industry group sits beside a list of top trades. Figures shown are example data.",
    caption: "Trade mix. Figures shown are example data.",
  },
] as const;

export type MarketFigureId = (typeof marketFigures)[number]["id"];
