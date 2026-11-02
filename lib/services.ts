import type { Faq } from "@/lib/faqs";
import { FEE_CREDIT, getOffer, startingFeeSentence, type OfferSlug } from "@/lib/offers";
import { pillarCode, pillarPath, pillarSlugs, type PillarSlug } from "@/lib/slugs";

export type { PillarSlug };
export { pillarCode, pillarPath, pillarSlugs };

export type ChipGroup = {
  label: string;
  items: readonly string[];
};

export type Audience = {
  name: string;
  detail: string;
};

export type Door = {
  title: string;
  lede: string;
  items: readonly string[];
};

export type Bridge = {
  title: string;
  body: string;
  href: string;
  label: string;
};

export type Pillar = {
  slug: PillarSlug;
  name: string;
  summary: string;
  heroLine: string;
  subhead: string;
  fit: string;
  seoTitle: string;
  metaDescription: string;
  llmsLine: string;
  pains: readonly string[];
  deliverables: readonly string[];
  audiences: readonly Audience[];
  offerSlugs: readonly OfferSlug[];
  systems: readonly ChipGroup[];
  faqs: readonly Faq[];
  related: readonly PillarSlug[];
  doors?: readonly Door[];
  bridge?: Bridge;
  close: string;
};

const systemsNote =
  "A name on this list is a system we can work with. It is not a client claim and not a partnership.";

export { systemsNote };

const whoWorks =
  "Mike Gotfryd does the work. The person who scopes it is the person who builds it. There is no handoff to a junior bench.";

export const pillars: readonly Pillar[] = [
  {
    slug: "build",
    name: "Build",
    summary: "Custom software for web, desktop, and mobile when the spreadsheet or the off-the-shelf tool is the real system.",
    heroLine: "You have a spec, a sketch, or a spreadsheet nobody else can run.",
    subhead:
      "We design and build the software you own: web, desktop, and mobile, plus internal tools, portals, and field apps. The first release is something people can use.",
    fit: "Startups and companies whose tools do not fit",
    seoTitle: "Custom Software for Web, Desktop, and Mobile",
    metaDescription:
      "Custom software for web, desktop, and mobile, plus internal tools and interface design. A Build Blueprint in about two weeks, then a fixed-price build. Birmingham, working nationwide.",
    llmsLine:
      "Custom web, desktop, and mobile software, internal tools, portals, field apps, and interface design, for startups and for companies whose off-the-shelf tools do not fit.",
    pains: [
      "The off-the-shelf tool covers the demo. The exception on the floor is the actual job.",
      "The process lives in a spreadsheet one person maintains.",
      "You can describe the product. Nobody has turned that into screens and a build plan.",
      "Field crews, a warehouse, or the office work around the software instead of in it.",
      "A vendor quote assumed a workflow your people do not follow.",
    ],
    deliverables: [
      "Custom software for web, desktop, and mobile",
      "Internal tools, portals, and field or operations apps",
      "Interface design: the flows and the screens, built against, not handed off as a picture",
      "A first release people can use",
      "A fixed price for the next slice, when you start from a Build Blueprint",
    ],
    audiences: [
      {
        name: "Startups",
        detail: "You can already describe the product. You need the interface and a first release you own.",
      },
      {
        name: "Operating companies",
        detail: "The packaged tool misses the exception that is the work. You need software shaped to that operation.",
      },
    ],
    offerSlugs: ["build-blueprint"],
    systems: [
      {
        label: "Surfaces",
        items: ["Web applications", "Desktop applications", "Mobile applications"],
      },
      {
        label: "What gets built",
        items: ["Internal tools", "Portals", "Field and operations apps", "A product a startup can ship"],
      },
      {
        label: "Design",
        items: ["Flows", "Screens", "A clickable prototype"],
      },
    ],
    faqs: [
      {
        question: "What does a Build Blueprint cost, and how long does it take?",
        answer: `A Build Blueprint takes about two weeks. ${startingFeeSentence("build-blueprint")} ${FEE_CREDIT} You leave with a specification, a clickable prototype, and a fixed price for the build.`,
      },
      {
        question: "What is included in a custom software build?",
        answer:
          "The interface, the software behind it, and a first release people can use. That can be a web app, a desktop app, a mobile app, an internal tool, a portal, or a field app. The blueprint names which of those are in the first release.",
      },
      {
        question: "Do you design the interface as well as build the software?",
        answer:
          "Yes. Flows and screens are part of the engagement. The prototype in a Build Blueprint is something you can click through before build work is priced.",
      },
      {
        question: "Who is this for?",
        answer:
          "Startups building the product they can already describe, and companies whose off-the-shelf tools do not fit the operation. If a packaged product already does the job, we will say so.",
      },
      {
        question: "Who does the work?",
        answer: whoWorks,
      },
      {
        question: "What happens after the first release?",
        answer:
          "You can stop, with the software and the notes. Or a monthly retainer covers maintenance and the next change. Hosting is part of Modernize when the application needs a home.",
      },
    ],
    related: ["connect", "modernize"],
    close: "Bring the sketch, the spreadsheet, or the workflow the current tool cannot hold.",
  },
  {
    slug: "connect",
    name: "Connect",
    summary: "Two-way sync, workflows, validation, single sign-on, APIs, and MCP servers between the SaaS you already run.",
    heroLine: "Sales, finance, and ops re-key the same order into three systems.",
    subhead:
      "We connect the products you already pay for. Records move both ways, workflows run with validation, and an API or an MCP server gives an agent a boundary it cannot cross.",
    fit: "Mid-size companies",
    seoTitle: "SaaS Integration, APIs, and MCP Servers",
    metaDescription:
      "Integrations between ERP, CRM, commerce, and accounting systems: two-way sync, workflows, SSO, APIs, and MCP servers. Start with a two-week Integration Audit.",
    llmsLine:
      "Enterprise integrations between SaaS products such as ERP, CRM, project management, HR and payroll, commerce, and accounting: two-way sync, workflows, validation, single sign-on, APIs, and MCP servers.",
    pains: [
      "The same customer has three names, in the CRM, the ERP, and a spreadsheet.",
      "A nightly export is the integration. Someone checks it in the morning.",
      "Reports disagree, so the meeting starts with which number is right.",
      "An order is entered in the store, again in the ERP, and again for fulfillment.",
      "An AI pilot stalled because the agent cannot see the system of record.",
    ],
    deliverables: [
      "Two-way sync between the systems you name",
      "Automated workflows with validation before a record is written",
      "Single sign-on",
      "APIs with logging, so a failure is visible",
      "MCP servers with an explicit boundary: what an agent may read, what it may change, and what it must leave alone",
      "A fixed-price build plan when you start from an Integration Audit",
    ],
    audiences: [
      {
        name: "Mid-size companies",
        detail: "The usual fit. Several products are already paid for, and people are the bridge between them.",
      },
      {
        name: "One painful pair",
        detail: "Sometimes the whole engagement is the CRM and the ERP, or the store and the accounting system.",
      },
    ],
    offerSlugs: ["integration-audit"],
    systems: [
      { label: "ERP", items: ["NetSuite", "Acumatica", "JD Edwards", "SAP"] },
      { label: "CRM", items: ["Salesforce", "HubSpot"] },
      { label: "Projects", items: ["Procore"] },
      { label: "Commerce", items: ["Shopify", "BigCommerce"] },
      { label: "Payments", items: ["Stripe"] },
      { label: "Accounting", items: ["QuickBooks"] },
      { label: "Identity and workplace", items: ["Microsoft 365", "Microsoft Entra"] },
      { label: "Also in play", items: ["HR and payroll systems", "Project management tools"] },
      {
        label: "How they connect",
        items: ["Two-way sync", "Validation", "Single sign-on", "APIs", "MCP servers"],
      },
    ],
    faqs: [
      {
        question: "What does an Integration Audit cost, and how long does it take?",
        answer: `An Integration Audit takes two weeks. ${startingFeeSentence("integration-audit")} ${FEE_CREDIT} You leave with a system map, the failure points, and a fixed price for the build.`,
      },
      {
        question: "Which systems do you connect?",
        answer:
          "The products a company already runs: ERP, CRM, project management, HR and payroll, commerce, and accounting. Platforms we work with include Salesforce, HubSpot, NetSuite, Acumatica, JD Edwards, SAP, Procore, BigCommerce, Shopify, Microsoft 365, Microsoft Entra, and QuickBooks. A name is a capability, not a client.",
      },
      {
        question: "What is an MCP server, and when do we need one?",
        answer:
          "MCP (Model Context Protocol) is a way for an AI agent to use a system you already run, inside a boundary you set. You need one when an agent should read or act in that system, and must not wander past it. Many Connect engagements are sync, workflows, and APIs only. The MCP server is added when an agent is actually in scope.",
      },
      {
        question: "Can a small business hire you without an in-house developer?",
        answer:
          "Yes. Connect is often the SaaS a small company already pays for, such as QuickBooks, Shopify, HubSpot, Stripe, and Salesforce. The point is that people stop re-keying the same record. The quote depends on which systems are involved. You get a fixed quote after a free call.",
      },
      {
        question: "Does every integration include an AI agent?",
        answer:
          "No. Most of the pain is double entry and reports nobody trusts. We fix that first. An agent comes after the systems agree, and only with an approval rule and a log.",
      },
      {
        question: "Who does the work?",
        answer: whoWorks,
      },
      {
        question: "What happens after the integration is live?",
        answer:
          "A monthly retainer can watch the integration, fix what breaks, and take the next change. You can also take the logging and the runbook and run it yourself.",
      },
    ],
    related: ["ai", "modernize"],
    bridge: {
      title: "The hard part of an agent is the integration.",
      body: "A model can draft a sentence. It cannot see the order, the invoice, or the employee record until those systems are connected, with a limit on what it may change. That limit is an API or an MCP server. The agent itself is on the AI page.",
      href: "/ai",
      label: "See AI",
    },
    close: "Bring the two systems that disagree, or the spreadsheet that sits between them.",
  },
  {
    slug: "modernize",
    name: "Modernize",
    summary: "Rebuild or replace the aging application without stopping the business, then host and maintain it.",
    heroLine: "The app that runs the business is one departure away from nobody understanding it.",
    subhead:
      "We rebuild or replace the application people still depend on, while the business keeps running. Then we host it and maintain it.",
    fit: "Applications the business still runs",
    seoTitle: "Legacy Application Modernization and Hosting",
    metaDescription:
      "Rebuild or replace a legacy application without stopping the business, then host and maintain it. Start with a Legacy App Health Check of one to two weeks.",
    llmsLine:
      "Legacy application modernization: rebuild or replace an aging app without stopping the business, then host and maintain it, including a repeatable release.",
    pains: [
      "One person knows how the nightly job works.",
      "A small change takes weeks because nobody trusts the side effects.",
      "The interface is older than the people using it. The workarounds are the process.",
      "The release is a folder on a machine someone set up years ago.",
      "A full rewrite was proposed. The business cannot pause while it happens.",
    ],
    deliverables: [
      "A written picture of what the application does today",
      "A rebuild or a replacement that keeps the operation moving",
      "Documentation a current team can use",
      "Hosting and maintenance after it is ready",
      "A release pipeline so a change is built, checked, and shipped the same way each time",
      "A maintenance quote from the Legacy App Health Check",
    ],
    audiences: [
      {
        name: "The company that still runs it",
        detail: "The application is how work gets done, and the person who understands it is the risk.",
      },
      {
        name: "After a rewrite pitch",
        detail: "A stop-and-rewrite was proposed. The business cannot pause. We look for a path that keeps orders, jobs, or cases moving.",
      },
    ],
    offerSlugs: ["legacy-health-check"],
    systems: [
      {
        label: "Applications",
        items: ["Web applications the business still runs", "Desktop line-of-business apps", "Internal tools with a single owner"],
      },
      {
        label: "Care after the change",
        items: ["Hosting", "Maintenance", "Patching", "A repeatable release", "Documentation of how it actually works"],
      },
    ],
    faqs: [
      {
        question: "What does a Legacy App Health Check cost, and how long does it take?",
        answer: `A Legacy App Health Check takes one to two weeks. ${startingFeeSentence("legacy-health-check")} ${FEE_CREDIT} You leave with a risk register, a path, and a maintenance quote.`,
      },
      {
        question: "Do you stop the business while the application is replaced?",
        answer:
          "No. The point of the health check is a path that keeps the operation moving: orders, jobs, or cases still get done while the application changes. A big-bang rewrite is the option we try not to take.",
      },
      {
        question: "Do you host and maintain the application afterward?",
        answer:
          "Yes. Hosting and maintenance are part of Modernize: we run the application, patch it, and keep the release repeatable. A monthly fee covers that care and a person to call. You can also take the pipeline and run it yourself.",
      },
      {
        question: "What if the health check says a rebuild does not make sense?",
        answer:
          "We say so. You keep the risk register and the notes. The fee still stands. We would rather stop there than start a project that does not pay for itself.",
      },
      {
        question: "Who does the work?",
        answer: whoWorks,
      },
      {
        question: "What do we own when it is done?",
        answer:
          "The application, the documentation, and the pipeline. Hosting with us is a choice after that, not a lock on the code.",
      },
    ],
    related: ["build", "connect"],
    close: "Bring the application people are afraid to change.",
  },
  {
    slug: "lead",
    name: "Lead",
    summary: "Fractional CTO, architecture reviews, technical roadmaps, and a governed way for teams to use AI coding agents.",
    heroLine: "Nobody senior is steering the tech, or AI coding tools are running ungoverned.",
    subhead:
      "Fractional CTO, architecture reviews, technical roadmaps, and a practical way for a team to use AI coding agents: written specs, review capacity, standards, and reusable skills.",
    fit: "Companies without a full-time CTO",
    seoTitle: "Fractional CTO and Agentic SDLC",
    metaDescription:
      "Fractional CTO, architecture reviews, technical roadmaps, and governed AI coding. An Architecture Review takes one to two weeks. Based in Birmingham, working nationwide.",
    llmsLine:
      "Fractional CTO, architecture reviews, technical roadmaps, team and process design, and Agentic SDLC: governance, review capacity, standards, reusable skills, and spec-driven development for AI coding agents.",
    pains: [
      "Architecture decisions are happening in pull requests, and nobody owns the whole.",
      "Three teams picked three stacks. None of them wrote down why.",
      "Developers are using coding agents. Review capacity did not grow with the volume of code.",
      "The roadmap is a slide. It does not say what to stop.",
      "You need a senior read before a hire, a purchase, or a rewrite.",
    ],
    deliverables: [
      "Fractional CTO, one or two days a week, month to month",
      "An architecture review with a written verdict",
      "A technical roadmap that says what is next and what waits",
      "Team and process design",
      "Agentic SDLC: governance for AI coding agents, review capacity, standards, reusable skills, and spec-driven development",
    ],
    audiences: [
      {
        name: "No full-time CTO",
        detail: "Someone has to be accountable for architecture and for what the team takes on. The seat can be one or two days a week.",
      },
      {
        name: "Teams using coding agents",
        detail: "The tools are already in the editor. Specs, review, and standards have not caught up with the amount of code they produce.",
      },
    ],
    offerSlugs: ["architecture-review", "ai-readiness"],
    systems: [
      {
        label: "Leadership",
        items: ["Fractional CTO", "Architecture reviews", "Technical roadmaps", "Team and process design"],
      },
      {
        label: "Agentic SDLC",
        items: ["Written specs", "Review capacity", "Standards", "Reusable skills", "Spec-driven development"],
      },
    ],
    faqs: [
      {
        question: "What does an Architecture Review cost, and how long does it take?",
        answer: `An Architecture Review takes one to two weeks. ${startingFeeSentence("architecture-review")} ${FEE_CREDIT} You leave with a written verdict and a prioritized fix list.`,
      },
      {
        question: "What does a fractional CTO retainer look like?",
        answer:
          "One or two days a week, month to month, with Mike Gotfryd. It can run beside a build or on its own. The monthly fee is set from those days, on the call. There is no annual lock-in.",
      },
      {
        question: "What is an Agentic SDLC?",
        answer:
          "It is how a team uses AI coding agents without losing the plot. Specs are written before code is generated. Review capacity matches the volume. Standards and reusable skills keep the output consistent. A person is accountable for what merges.",
      },
      {
        question: "Do you also assess whether the company is ready for AI?",
        answer: `Yes. The AI Readiness Assessment is a separate two-week offer. ${startingFeeSentence("ai-readiness")} It ranks uses, names the integration gaps, and ends in a 90-day plan. It is the right first step when the question is what to build, not how the current system is shaped.`,
      },
      {
        question: "Who does the work?",
        answer: whoWorks,
      },
      {
        question: "What if the review says the plan should stop?",
        answer:
          "That is a useful outcome. You keep the verdict. We would rather write that down than help you spend a year on the wrong system.",
      },
    ],
    related: ["ai", "build"],
    bridge: {
      title: "When the question is the AI itself, start with readiness.",
      body: "An architecture review judges a system or a plan. An AI Readiness Assessment ranks uses, cost, and the integrations an agent would need. Both are fixed-fee first steps. The build of an agent lives on the AI page.",
      href: "/ai",
      label: "See AI",
    },
    close: "Bring the decision you are about to make, or the coding tools the team already turned on.",
  },
  {
    slug: "ai",
    name: "AI",
    summary: "Assistants, applied AI, and agents that act inside your systems, plus the advice for when not to build yet.",
    heroLine: "Pilots that never reach production.",
    subhead:
      "We build assistants, applied AI, and agents that take a real action inside your systems, with evaluations, human approval, and an audit trail. We also say when the first step is a plan, not a build.",
    fit: "Teams with a stalled pilot, or a decision to make",
    seoTitle: "AI Agents, Applied AI, and AI Strategy",
    metaDescription:
      "AI agents and applied AI wired into the systems you already run, plus strategy and readiness when a build is premature. The hard part of an agent is the integration.",
    llmsLine:
      "Two doors: we build generative AI, applied AI, and agents with guardrails, evaluations, human approval, audit trails, and cost controls; we advise on strategy, readiness, use cases, model choice, governance, token cost, and training.",
    pains: [
      "A chatbot demo impressed the room. It cannot see the order, the invoice, or the policy.",
      "Nobody can say what the model is allowed to do, or who approves an action.",
      "Token spend showed up on a card with no owner.",
      "Staff were told to use AI, with no workflow and no training.",
      "The pilot worked on sample data. Production data lives in three systems that do not agree.",
    ],
    deliverables: [
      "An assistant grounded in your own documents, including search over those files",
      "Applied AI: insights, forecasting, and workflow automation",
      "An agent that takes a real action, with a boundary",
      "Evaluations, human approval, an audit trail, and cost controls",
      "Or, on the advice side: a strategy, a ranked list of uses, and a 90-day plan",
    ],
    doors: [
      {
        title: "We build it",
        lede: "Software that uses a model and is accountable for what it does.",
        items: [
          "Generative AI: assistants grounded in your own data, and search over your documents",
          "Applied AI: insights, forecasting, and workflow automation",
          "Agents that take a real action, with evaluations, human approval, an audit trail, and cost controls",
        ],
      },
      {
        title: "We advise",
        lede: "A decision you can defend, before anyone builds the wrong thing.",
        items: [
          "AI strategy and a readiness assessment",
          "Use-case prioritization, including what to skip",
          "Vendor and model selection",
          "Governance, and the cost of tokens",
          "Training for people who are not engineers",
        ],
      },
    ],
    audiences: [
      {
        name: "A pilot that stalled",
        detail: "The demo worked on sample text. It cannot see the systems the business runs on, and nobody will approve an action it takes.",
      },
      {
        name: "A decision before a build",
        detail: "You want the uses ranked, the cost visible, and a written reason to wait on the ones that are not ready.",
      },
    ],
    offerSlugs: ["ai-readiness", "agent-pilot"],
    systems: [
      {
        label: "Build",
        items: ["Document assistants", "Search over your files", "Forecasting", "Workflow automation", "Agents that act"],
      },
      {
        label: "Controls",
        items: ["Evaluations", "Human approval", "Audit trails", "Cost and token limits"],
      },
      {
        label: "Advice",
        items: ["Use-case ranking", "Vendor and model selection", "Governance", "Training for non-technical staff"],
      },
      {
        label: "The connection",
        items: ["APIs", "MCP servers", "The systems on the Connect page"],
      },
    ],
    faqs: [
      {
        question: "What does an AI Readiness Assessment cost, and how long does it take?",
        answer: `An AI Readiness Assessment takes two weeks. ${startingFeeSentence("ai-readiness")} ${FEE_CREDIT} You leave with a ranked list of uses, the gaps, and a 90-day plan.`,
      },
      {
        question: "What does an Agent Pilot cost, and how long does it take?",
        answer: `An Agent Pilot takes about four weeks. ${startingFeeSentence("agent-pilot")} ${FEE_CREDIT} You leave with one agent in a production-like setting, an evaluation set, an approval rule, and a log.`,
      },
      {
        question: "What guardrails does an agent get?",
        answer:
          "A written boundary: which systems it may touch, which actions need a person, and what is logged. Evaluations so you can tell if a change made it worse. A limit on token spend. If we cannot name the boundary, we do not put the agent in front of the system.",
      },
      {
        question: "Why do you say the hard part of an agent is the integration?",
        answer:
          "Because the model is not where these projects stall. The stall is the order, the invoice, the employee, or the policy sitting in a system the agent cannot see. Connect builds that path: APIs and MCP servers with an explicit boundary. The agent sits on top of it.",
      },
      {
        question: "Do you train people who are not engineers?",
        answer:
          "Yes, on the advice side. Training is for the staff who will use the assistant or approve the agent's action. It is part of making the thing operable, not a slide deck about the industry.",
      },
      {
        question: "Who does the work?",
        answer: whoWorks,
      },
      {
        question: "What if the honest answer is not to build an agent?",
        answer:
          "Then the readiness assessment says that, and you keep the plan. A pilot that should not exist is a result. We will not invent a use case to fill the weeks.",
      },
    ],
    related: ["connect", "lead"],
    bridge: {
      title: "The hard part of an agent is the integration.",
      body: "If the agent has to read or write a system of record, that work is Connect: two-way sync where the data is wrong, then an API or an MCP server with a boundary. Building the agent before the systems agree produces another pilot.",
      href: "/connect",
      label: "See Connect",
    },
    close: "Bring the pilot that stalled, or the decision you have not made yet.",
  },
];

const bySlug = new Map(pillars.map((pillar) => [pillar.slug, pillar]));

export function getPillar(slug: string): Pillar | undefined {
  return bySlug.get(slug as PillarSlug);
}

export function isPillarSlug(slug: string): slug is PillarSlug {
  return bySlug.has(slug as PillarSlug);
}

/** Home tiles keep the four original films. AI has its own band and page. */
export const tilePillars = pillars.filter(
  (pillar): pillar is Pillar & { slug: Exclude<PillarSlug, "ai"> } => pillar.slug !== "ai",
);

export function offersOnPillar(pillar: Pillar) {
  return pillar.offerSlugs.map((slug) => getOffer(slug));
}
