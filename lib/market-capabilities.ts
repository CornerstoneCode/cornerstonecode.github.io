export type HighlightBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type MarketCapability = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  caption: string;
  highlights: readonly HighlightBox[];
};

export const marketCapabilities = [
  {
    id: "orchestration",
    title: "Multi-agent orchestration",
    summary: "An orchestrator routes each question",
    detail:
      "The orchestrator reads the question and the current page context, then routes the work to the specialists that can answer it. Calls go over the A2A protocol or a direct call.",
    caption: "The Copilot drawer is where the orchestrator takes the question and returns the routed answer.",
    highlights: [{ left: 66.2, top: 3.8, width: 31.3, height: 92.2 }],
  },
  {
    id: "specialists",
    title: "Specialist agents",
    summary: "Knowledge, bid forecast, and federal market data",
    detail:
      "Three specialists sit behind the orchestrator: knowledge base, bid forecast, and federal market data. Each one stays on its own sources and tools.",
    caption: "The three chips name the specialists that ran for this example question.",
    highlights: [{ left: 67.2, top: 22.4, width: 24.8, height: 3.6 }],
  },
  {
    id: "citations",
    title: "Cited answers",
    summary: "Sources link to in-app records and source URLs",
    detail:
      "Answers stream with citations. A citation can open an in-app record, such as a mart table, or a source URL from the public feed that supplied the figure.",
    caption: "Sources on the example answer link to the mart record, BLS employment, and the bid forecast.",
    highlights: [{ left: 67.2, top: 45.2, width: 28.6, height: 8.4 }],
  },
  {
    id: "knowledge",
    title: "Knowledge search",
    summary: "Answers grounded in indexed SQL and project documents",
    detail:
      "The knowledge specialist searches Azure AI Search over indexed SQL rows and project documents, then returns passages the answer can cite.",
    caption: "Knowledge base search is the first specialist chip on this example answer.",
    highlights: [{ left: 67.2, top: 22.4, width: 8.6, height: 3.6 }],
  },
  {
    id: "tools",
    title: "Tool calls",
    summary: "Chips show which specialist ran",
    detail:
      "Each specialist call leaves a chip on the answer. The chips name the work that ran, so a reader can see which specialist produced the figures.",
    caption: "Tool chips sit above the example answer and name each specialist call.",
    highlights: [{ left: 67.2, top: 22.4, width: 24.8, height: 3.6 }],
  },
  {
    id: "forecasts",
    title: "Verified forecasts",
    summary: "Deterministic code checks numbers and citations",
    detail:
      "Scout, Forecaster, and Strategist write a pursuit brief. A deterministic Autograder then checks numbers, citations, and confident wording in code. If a check fails, the UI shows an unverified template.",
    caption: "Bid forecast in the sidebar opens the pursuit brief and its verification checks.",
    highlights: [{ left: 3.2, top: 25.6, width: 12.4, height: 2.2 }],
  },
  {
    id: "evaluations",
    title: "Evaluations",
    summary: "A 16-case golden set scores routing and quality",
    detail:
      "A 16-case golden set scores routing, tool allow lists, and answer quality. A miss on a fail threshold fails the run and gates the build. The checks are listed in Evaluations and data.",
    caption: "Evaluations run off this screen. The 16-case golden set is summarized further down the page.",
    highlights: [],
  },
  {
    id: "readonly",
    title: "Read-only tools",
    summary: "MCP tools allow-listed per specialist",
    detail:
      "A read-only .NET MCP server exposes the API tools. Each specialist may call only the tools on its allow list. A call outside that list is refused.",
    caption: "The chips show the read-only specialist calls that this example answer was allowed to make.",
    highlights: [{ left: 67.2, top: 22.4, width: 24.8, height: 3.6 }],
  },
  {
    id: "ingestion",
    title: "Public data ingestion",
    summary: "Federal procurement and economic sources",
    detail:
      "Queue-driven .NET ingestion loads public sources, including SAM.gov, USAspending, Census, FRED, BLS, OpenFEMA, Grants.gov, BEA, and SEC EDGAR, into an Azure SQL reporting mart.",
    caption: "The map and the Federal data view are built from those public procurement and economic sources.",
    highlights: [
      { left: 16.4, top: 27.8, width: 49.4, height: 64.8 },
      { left: 3.2, top: 55.5, width: 12.4, height: 2.2 },
    ],
  },
] as const satisfies readonly MarketCapability[];

export type MarketCapabilityId = (typeof marketCapabilities)[number]["id"];

export const exampleTraceSteps = [
  {
    id: "prompt",
    title: "User prompt",
    body: "The example question on the hero screen is: Where are public hospital HVAC awards clustering, and where does local trade capacity look thin? The page context is Map.",
  },
  {
    id: "route",
    title: "Orchestrator routes",
    body: "The orchestrator routes the question to three specialists: knowledge base, bid forecast, and federal market data. The calls go over the A2A protocol or a direct call.",
  },
  {
    id: "tools",
    title: "Read-only MCP tools",
    body: "Each specialist may call only the tools on its allow list. The MCP server is read-only. The example chips are Knowledge base search, Bid forecast, and Federal market data.",
  },
  {
    id: "answer",
    title: "Grounded answer",
    body: "The example answer cites Hospital HVAC awards by state (Mart), Local HVAC employment (BLS), and Bid forecast, public hospital pursuits. Figures in that answer are example data.",
  },
] as const;

export const goldenEvalChecks = [
  {
    name: "Routing accuracy",
    detail: "The orchestrator sends the case to the expected specialist or specialists.",
  },
  {
    name: "Tool allow-list enforcement",
    detail: "A specialist cannot call a tool outside its allow list.",
  },
  {
    name: "Tool call accuracy",
    detail: "The specialist calls the tool the case expects, with arguments that match the question.",
  },
  {
    name: "Intent resolution",
    detail: "The run addresses the question that was asked.",
  },
  {
    name: "Task adherence",
    detail: "The run stays on the assigned task and does not wander into unrelated work.",
  },
  {
    name: "Relevance",
    detail: "The answer stays on the construction market question and the page context.",
  },
  {
    name: "Groundedness",
    detail: "Figures and claims in the answer are supported by retrieved records or cited sources.",
  },
] as const;
