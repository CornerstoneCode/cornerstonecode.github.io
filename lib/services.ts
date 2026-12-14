import type { Faq } from "@/lib/faqs";
import { getOffer, type OfferSlug } from "@/lib/offers";
import { pillarCode, pillarPath, pillarSlugs, type PillarSlug } from "@/lib/slugs";

export type { PillarSlug };
export { pillarCode, pillarPath, pillarSlugs };

export type StartStep = {
  name: string;
  length: string;
  detail: string;
};

export type Pillar = {
  slug: PillarSlug;
  name: string;
  /** Home tiles use this line. Keep it stable. */
  summary: string;
  heroLine: string;
  subhead: string;
  cta: string;
  /** Home tiles use this title. Keep it stable. */
  seoTitle: string;
  metaDescription: string;
  llmsLine: string;
  scopeLabel: string;
  scopeItems: readonly string[];
  approachTitle: string;
  approach: readonly string[];
  steps: readonly StartStep[];
  aside?: { body: string; href: string; label: string };
  faqs: readonly Faq[];
  close: string;
  offerSlugs: readonly OfferSlug[];
};

export const pillars: readonly Pillar[] = [
  {
    slug: "build",
    name: "Build",
    summary: "Custom software for web, desktop, and mobile when the spreadsheet or the off-the-shelf tool is the real system.",
    heroLine: "Buy what everyone has. Build what only you have.",
    subhead:
      "We design and build custom software for the web, desktop and phones: internal tools, customer-facing applications, and the systems behind them.",
    cta: "Get a straight answer on build vs buy",
    seoTitle: "Custom Software for Web, Desktop, and Mobile",
    metaDescription:
      "We design and build custom software for the web, desktop and phones: internal tools, customer-facing applications, and the systems behind them.",
    llmsLine:
      "Custom software a company owns: internal tools and portals, customer-facing web and mobile applications, desktop and field applications, and the APIs behind them, with AI features where they help. A straight answer on build versus buy. You own the software and the data.",
    scopeLabel: "What we build",
    scopeItems: [
      "Internal tools and portals shaped around how your team actually works.",
      "Customer-facing web and mobile applications.",
      "Desktop and field applications.",
      "The APIs and back ends that connect them, with AI features where they help.",
    ],
    approachTitle: "A straight answer on build versus buy.",
    approach: [
      "Custom software is worth it when it fits work that is specific to your business and gives you something a competitor can't simply subscribe to. When a product already does the job, we'll tell you to buy it. When building makes sense, we start with the flows that matter most, put a clickable prototype in front of the people who will use it, and build a first release they can rely on. You own the software and the data.",
      "Our founder's own start was exactly this. Commercial software didn't fit how a business actually operated, so he built a custom system instead. It became the foundation that made every later system cheaper to add, which is the real case for building: your first system should make the next one easier. Since then he has led web, desktop and mobile work, including field and operations applications, an employee hub with single sign-on, and a financial forecasting platform.",
    ],
    steps: [
      {
        name: "Build Blueprint",
        length: "about two weeks",
        detail:
          "A written scope, a clickable prototype of the main flows, and a fixed quote for the first release. Afterward we can host and maintain the software month to month.",
      },
    ],
    faqs: [
      {
        question: "How long does a custom project take?",
        answer: "It depends on the scope. The Blueprint gives you a firm plan before you commit.",
      },
      {
        question: "Who owns the code?",
        answer: "You do.",
      },
      {
        question: "Can you build for web, desktop and mobile?",
        answer: "Yes, and they can share one back end.",
      },
      {
        question: "What happens after launch?",
        answer: "We can host, maintain and keep improving it, or hand it to your team.",
      },
    ],
    close: "A straight answer, whatever it is.",
    offerSlugs: ["build-blueprint"],
  },
  {
    slug: "connect",
    name: "Connect",
    summary:
      "System and API integrations, data sync, workflow automation, and AI on the software you already run: SaaS, ERP, custom apps, databases, files, and legacy systems.",
    heroLine: "Connect the software your business runs on.",
    subhead:
      "We build integrations that keep your systems in agreement, so records move on their own and nobody retypes the same information twice.",
    cta: "Start with an integration audit",
    seoTitle: "System and API integration",
    metaDescription:
      "We build integrations that keep your systems in agreement, so records move on their own and nobody retypes the same information twice.",
    llmsLine:
      "Integrations that keep business systems in agreement: ERP, accounting, HR, CRM, project tools, custom and older applications, workflows, and AI that acts only with approval. Every run is logged. You own the code and the documentation.",
    scopeLabel: "What we connect",
    scopeItems: [
      "Business systems such as ERP, accounting, HR, CRM and project tools.",
      "Custom and older applications, including ones that only offer a database or a file export.",
      "Automated workflows that run on an event or a schedule, with a person on the steps that should stay manual.",
      "AI that can read from those systems and act only with approval.",
    ],
    approachTitle: "One record, one owner, and a log of everything.",
    approach: [
      "A good integration is mostly decisions: which system owns each record, what happens when two systems disagree, and who hears about it when something fails. We write those rules down with you first, then build the connection using each system's own API where it has one. Every run is logged and monitored, and access is limited to what the job needs. You own the code and the documentation.",
      "Integration is where our founder's experience runs deepest. He has led work connecting hundreds of integrations across more than thirty SaaS products, linking systems such as Procore, JD Edwards, Salesforce, SAP SuccessFactors, Acumatica, HubSpot and BigCommerce. He also put one secure sign-on, built on OAuth 2.0 and OpenID Connect with Microsoft Entra ID, across more than thirty applications and services. The pattern held every time: each integration made the next one cheaper.",
    ],
    steps: [
      {
        name: "Integration Audit",
        length: "two weeks",
        detail:
          "A map of your systems and the information that should move between them, the places where data is entered twice or drifts, and a fixed quote to connect them. After launch, we can monitor and maintain the integrations month to month.",
      },
    ],
    faqs: [
      {
        question: "Do we need an in-house developer?",
        answer: "No.",
      },
      {
        question: "What if a system has no API?",
        answer: "We use its database, a file export or secure file transfer, or build an API for it.",
      },
      {
        question: "What about tools like Zapier?",
        answer: "They're right for some jobs. We'll tell you when they are, and when a custom integration is the better fit.",
      },
      {
        question: "Who owns the integration?",
        answer: "You do, including the code and the documentation.",
      },
    ],
    close: "Bring us the systems that should be talking.",
    offerSlugs: ["integration-audit"],
  },
  {
    slug: "modernize",
    name: "Modernize",
    summary: "Rebuild or replace the aging application without stopping the business, then host and maintain it.",
    heroLine: "Modernize the software your business runs on.",
    subhead:
      "We rebuild, replace or carefully update the application your team depends on, in stages, while the work keeps moving. Then we host it and look after it.",
    cta: "Start with a health check",
    seoTitle: "Legacy Application Modernization and Hosting",
    metaDescription:
      "We rebuild, replace or carefully update the application your team depends on, in stages, while the work keeps moving. Then we host it and look after it.",
    llmsLine:
      "Modernize a desktop or web application, its database and reports, unsupported servers and releases, and the missing documentation. The current system stays in service until the new one has earned the switch. Hosting and maintenance can continue month to month.",
    scopeLabel: "What we modernize",
    scopeItems: [
      "Desktop and web applications the business still relies on every day.",
      "Databases and reports that have grown up over many years.",
      "Old servers, manual releases and software versions that are no longer supported.",
      "The documentation that was never written, so more than one person understands the system.",
    ],
    approachTitle: "The right call first, then small, safe steps.",
    approach: [
      "Not every older system needs a rewrite. We start by learning what the application really does and who depends on it. Then we recommend one of four paths: improve what's there, move it to modern hosting, rebuild it in stages, or replace it with a product you can buy. Whichever you choose, the change happens in pieces you can check, and the current system stays in service until the new one has earned the switch.",
      "Our founder has spent years where old and new systems have to work together: replacing a legacy intranet with a custom platform, connecting ERP, CRM and project systems that were never designed to talk to each other, and putting centralized sign-on across more than thirty applications. That's why we plan the connections and the data first. It's where modernization projects succeed or stall.",
    ],
    steps: [
      {
        name: "Legacy App Health Check",
        length: "one to two weeks",
        detail:
          "We read the code, talk with the people who use the application, and give you a written assessment: what it does, where the risk is, the path we recommend, and a fixed quote for the work. After the work is done, hosting and maintenance run month to month, with a direct line to us.",
      },
    ],
    faqs: [
      {
        question: "Will the business have to stop while this happens?",
        answer: "No. The work is planned so people keep using the system.",
      },
      {
        question: "Do we have to rewrite everything?",
        answer: "Often not. The health check shows which parts are worth changing.",
      },
      {
        question: "What happens to our data?",
        answer: "It moves with the system and is checked against the original before anything is switched.",
      },
      {
        question: "Who owns the code?",
        answer: "You do, along with the documentation and the release process.",
      },
      {
        question: "Can you host and maintain it afterward?",
        answer: "Yes, month to month. You can also take it in-house at any time.",
      },
    ],
    close: "Let's talk through your application.",
    offerSlugs: ["legacy-health-check"],
  },
  {
    slug: "lead",
    name: "Lead",
    summary: "Fractional CTO, architecture reviews, technical roadmaps, and a governed way for teams to use AI coding agents.",
    heroLine: "Senior technical leadership, without a full-time hire.",
    subhead:
      "Fractional CTO work, architecture reviews and technical roadmaps for companies that need experienced judgment on their technology.",
    cta: "Book an architecture review",
    seoTitle: "Fractional CTO and Agentic SDLC",
    metaDescription:
      "Fractional CTO work, architecture reviews and technical roadmaps for companies that need experienced judgment on their technology.",
    llmsLine:
      "Fractional CTO work, one or two days a week and month to month, plus architecture reviews, technical roadmaps, hiring support, and standards for teams that write code with AI assistants. Recommendations are written down, with the trade-offs in plain language.",
    scopeLabel: "Where we help",
    scopeItems: [
      "A part-time CTO, one or two days a week, month to month.",
      "A second opinion before a big decision: a platform, a vendor, a rewrite or a key hire.",
      "A roadmap that both the business and the developers understand.",
      "Standards and review for a team that writes code with AI assistants.",
    ],
    approachTitle: "Clear recommendations, with the reasoning written down.",
    approach: [
      "Technical leadership is mostly judgment about what to build, what to buy and what to stop doing. We give you a clear recommendation, the trade-offs in plain language and a written record, so your leadership team can decide with confidence and your developers understand why.",
      "Our founder has led from the inside. He led an engineering organization of sixteen across three distributed teams while still building, and turned executive priorities into architecture, roadmaps and standards the teams could build against. He set up the habits that keep a team steady: blameless post-mortems, written architecture reviews, clear interview rubrics and career paths. He also handled vendor analysis and contract review, so we can help you judge what a platform will really cost to live with.",
      "When a team writes code with AI, speed isn't the hard part. Review is. We put in place a specification before the code, reusable skills that carry your standards, and enough review capacity that the extra code doesn't swamp the people checking it. With this approach, AI-assisted engineering delivered 2.3 times the throughput.",
    ],
    steps: [
      {
        name: "Architecture Review",
        length: "one to two weeks",
        detail:
          "You get a written assessment of a system or a plan, with a clear recommendation and a prioritized list of what to change and what to leave alone. Fractional CTO work can begin with the review or on its own, and it runs month to month with no annual commitment.",
      },
    ],
    aside: {
      body: "If the open question is where AI fits, the AI Readiness Assessment (two weeks) is the better first step.",
      href: "/ai",
      label: "See AI",
    },
    faqs: [
      {
        question: "How much time does a fractional CTO spend with us?",
        answer: "Usually one or two days a week, agreed up front.",
      },
      {
        question: "Can you work alongside our developers or our agency?",
        answer: "Yes. Most of the work is helping an existing team decide well.",
      },
      {
        question: "Do you help us hire?",
        answer: "Yes: defining the role, running interviews and judging technical fit.",
      },
      {
        question: "What if we only need one decision reviewed?",
        answer: "That's what the Architecture Review is for.",
      },
    ],
    close: "Bring us the decision you're facing.",
    offerSlugs: ["architecture-review", "ai-readiness"],
  },
  {
    slug: "ai",
    name: "AI",
    summary: "Assistants, applied AI, and agents that act inside your systems, plus the advice for when not to build yet.",
    heroLine: "AI that works inside your business.",
    subhead:
      "We build assistants and agents connected to the systems you already use, with clear limits and a person approving what matters. And we'll tell you honestly where AI is worth it.",
    cta: "Start with a readiness assessment",
    seoTitle: "AI Agents, Applied AI, and AI Strategy",
    metaDescription:
      "We build assistants and agents connected to the systems you already use, with clear limits and a person approving what matters. And we'll tell you honestly where AI is worth it.",
    llmsLine:
      "Assistants on your own documents, agents that take routine steps, forecasting on data you already collect, and AI added to software you already use. Limits, human approval, audit trails and running cost are set up front. An AI Readiness Assessment is two weeks. An Agent Pilot is about four weeks.",
    scopeLabel: "What we build",
    scopeItems: [
      "Assistants that answer questions from your own documents and data.",
      "Agents that take routine steps in a workflow off your team's plate.",
      "Forecasting and reporting on data you already collect.",
      "AI added to the software your team already uses.",
    ],
    approachTitle: "Connected, limited and accountable.",
    approach: [
      "Most of the work in business AI isn't the model. It's connecting the model to your real systems and deciding what it is allowed to do. We set those limits up front, put a person on the steps that matter, keep a record of every action, and keep running costs visible.",
      "Our founder has built this at scale. It began with a safe place for people to use generative AI on data the company owned. From there came a knowledge layer, so answers reflected how the business really works, and then agents connected to the live systems behind it. That became a production agent platform running hundreds of agents across dozens of applications, working across more than one AI provider, with human approval gates, least-privilege access, full audit trails and automated evaluation of quality and safety. He also set up model choice and cost monitoring so spending stayed visible, and trained non-technical colleagues on what AI can and can't do.",
    ],
    steps: [
      {
        name: "AI Readiness Assessment",
        length: "two weeks",
        detail: "Where AI is worth it for your business, what it would need, and a 90-day plan.",
      },
      {
        name: "Agent Pilot",
        length: "about four weeks",
        detail: "One agent doing real work in your environment, with its limits and approvals in place.",
      },
    ],
    faqs: [
      {
        question: "Is our data kept private?",
        answer: "That's decided up front. Access is limited to what the job needs, and we work within your policies.",
      },
      {
        question: "Which AI models do you use?",
        answer: "Whichever fits the job. We've built across more than one provider, so you aren't tied to one.",
      },
      {
        question: "What does it cost to run?",
        answer: "You see the expected running cost before launch, and limits are set in advance.",
      },
      {
        question: "Does our data need to be clean first?",
        answer: "Not perfect. The assessment shows what needs fixing before an agent can rely on it.",
      },
      {
        question: "Can you train our staff?",
        answer: "Yes, including people who aren't technical.",
      },
    ],
    close: "Find out where AI is worth it for you.",
    offerSlugs: ["ai-readiness", "agent-pilot"],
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
