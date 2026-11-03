import type { Faq } from "@/lib/faqs";
import { FEE_CREDIT, startingFeeSentence } from "@/lib/offers";

export const CONNECT_TITLE =
  "System & API Integration Services | Birmingham, AL & Remote | CornerstoneCode";

export const CONNECT_META_DESCRIPTION =
  "System and API integrations, data sync, workflow automation, and AI on the software you already run. Senior US developers. Birmingham, AL and remote. Fixed quote after a free call.";

/** A sentence answer engines can quote. Products are not the definition. */
export const CONNECT_DEFINITION =
  "CornerstoneCode builds and maintains integrations that move data between your business systems automatically, using each system's API, database, or file export.";

export const CONNECT_H1 = "We connect the software your business runs on.";

export const CONNECT_SUBHEAD =
  "System and API integrations, data sync, workflow automation, and AI added to the systems you already use. Senior US-based developers, at competitive rates.";

export const capabilities = [
  {
    title: "Data that syncs itself across every system.",
    detail: "Orders, customers, and jobs stay one record. When two systems both change, a written rule says which one wins.",
  },
  {
    title: "Workflows that run without retyping.",
    detail: "An event or a schedule starts the work. Checks run before a record is written. A person stays on the step that should not be automatic.",
  },
  {
    title: "Custom APIs and integrations built to last.",
    detail: "We use the API a system already has, or we build one, with a contract and a log the next change can follow.",
  },
  {
    title: "AI inside the systems you already use, with human approval.",
    detail: "The model can read those systems. It cannot change a record until a person approves. The approval is logged.",
  },
  {
    title: "Integrations that are monitored, documented, and yours.",
    detail: "A failed run raises an alert. You own the code, the field map, and the runbook.",
  },
] as const;

export type Problem = {
  id: string;
  kicker: string;
  question: string;
  lede: string;
  points: readonly string[];
  href?: string;
  hrefLabel?: string;
};

export const connectProblems: readonly Problem[] = [
  {
    id: "data-sync",
    kicker: "Data sync",
    question: "Data that syncs across the systems you name.",
    lede: "One record, both ways, with a rule for which system wins.",
    points: [
      "A field map, so customer, order, employee, or job means the same thing in each system",
      "A retry that does not create a second copy of the same record",
      "A log of what moved, what failed, and which system was the source",
    ],
  },
  {
    id: "workflows",
    kicker: "Workflow automation",
    question: "Workflows that run without retyping.",
    lede: "An event starts the work. A person stays where a person should.",
    points: [
      "The trigger is a change in a system you already run, a file arriving, or a clock",
      "Checks run first: required fields, duplicates, and amounts that do not add up",
      "Approval is a step in the flow, not an afterthought in someone's inbox",
    ],
  },
  {
    id: "apis",
    kicker: "APIs",
    question: "Custom APIs, including for a system with no connector.",
    lede: "We use the API it has, or we build one.",
    points: [
      "Webhooks when the system should push an event, polling when it will not",
      "An API in front of a homegrown app, so other systems are not reading its database ad hoc",
      "Logging on the boundary, so a failure is a record and not a rumor",
    ],
  },
  {
    id: "ai-in-systems",
    kicker: "AI integration",
    question: "How do you add AI to the systems you already use?",
    lede: "It can read. It cannot write until a person approves.",
    points: [
      "What the model may read, what it may propose, and what it must not touch, written down before it is connected",
      "A person approves a write. The approval and the change are logged",
      "Your records are not used to train a public model",
    ],
    href: "/ai",
    hrefLabel: "The agent itself is on the AI page",
  },
  {
    id: "brittle-tools",
    kicker: "Owned integrations",
    question: "An integration you own, monitored and documented.",
    lede: "The path, the log, and the alert are yours.",
    points: [
      "A task limit, a rate limit, or a connector that does not match the record you actually use",
      "Two-way sync and branching rules that became a pile of zaps",
      "A fixed quote for a defined scope, instead of a per-task price that grew with volume",
    ],
  },
  {
    id: "legacy",
    kicker: "Legacy and on-prem",
    question: "Legacy and on-prem systems, connected.",
    lede: "An API, a database, a file, or SFTP.",
    points: [
      "The integration runs while the old system keeps doing the job",
      "A file drop is a valid interface when that is what the system can do",
      "Credentials stay least-privilege, including on a server you still host",
    ],
  },
];

export const costDrivers = [
  "How many systems, and whether data moves one way or both",
  "API quality: documentation, auth, rate limits",
  "How much data moves, and how often",
  "Field maps and which system wins a conflict",
  "Monitoring, retries, and alerts",
] as const;

export const trustPoints = [
  {
    title: "Senior, US-based",
    detail: "Mike Gotfryd scopes the work and builds it.",
  },
  {
    title: "Monitoring and alerts",
    detail: "A failed run raises an alert.",
  },
  {
    title: "Rate limits, retries, logs",
    detail: "The integration stays inside the vendor's limits. Every run is logged.",
  },
  {
    title: "Least-privilege credentials",
    detail: "Access is only what the job needs. Secrets stay out of the code.",
  },
  {
    title: "You own the code",
    detail: "The integration, the field map, and the runbook are yours.",
  },
  {
    title: "An honest stop",
    detail: "When Zapier or a built-in connector is enough, we say so.",
  },
] as const;

export const comparisonColumns = ["Zapier or a similar tool", "iPaaS", "Custom integration (this page)"] as const;

export const comparisonRows: readonly { topic: string; cells: readonly [string, string, string] }[] = [
  {
    topic: "Best fit",
    cells: [
      "One trigger, one action, low volume. A person would notice if it stopped.",
      "Many standard connectors, and someone on your staff will own the platform.",
      "Rules, volume, a homegrown system, or a failure that has to be visible.",
    ],
  },
  {
    topic: "Two-way sync and odd rules",
    cells: [
      "Branching and two-way sync get brittle as the path grows.",
      "Stronger, until the connector does not match the record you use.",
      "The field map and the conflict rule are written for your records.",
    ],
  },
  {
    topic: "No connector for that system",
    cells: [
      "That system stays out, or someone keeps typing it.",
      "Same, unless the platform sells a connector for it.",
      "An API, a database, or a file export is enough to start.",
    ],
  },
  {
    topic: "When it hurts",
    cells: [
      "A task cap, a rate limit, or a per-task price that grew with volume.",
      "A connector upgrade, or a platform fee that outgrew the work.",
      "A vendor changes its API. Monitoring is part of the build, so the failure is an alert.",
    ],
  },
  {
    topic: "AI in the system",
    cells: [
      "A step that calls a model, with little control over what it writes back.",
      "Depends on the product. The write-back is often just as loose.",
      "An assistant inside your systems. A person approves a change. The change is logged.",
    ],
  },
  {
    topic: "What you own",
    cells: ["The zap, on their plan.", "The flows, inside their product.", "The code and the documentation."],
  },
];

export const connectFaqs: readonly Faq[] = [
  {
    question: "What drives the cost of an integration?",
    answer: `The number of systems, whether data moves one way or both ways, how good the APIs are, how much data moves, how much it has to be transformed, and whether you want monitoring and alerts. Software license fees are separate: you pay the vendor for the product, and the quote is the integration work. Rates are competitive, well below typical agency pricing. The quote is fixed and written, and it comes after a free call. ${FEE_CREDIT}`,
  },
  {
    question: "How long does an integration take?",
    answer: `A two-system sync against a documented API is often a few weeks once the scope is written. Weaker APIs, heavier transformation, or more systems take longer, and the quote says how long. If the map is unclear, the first step is an Integration Audit. ${startingFeeSentence("integration-audit")} ${FEE_CREDIT}`,
  },
  {
    question: "When is Zapier enough, and when do we need a custom integration?",
    answer:
      "Zapier, or a tool like it, is enough when the path is simple, the volume is low, and someone would notice if it stopped. A custom integration is the right tool when the rules are specific, the volume makes per-task pricing painful, the system has no connector, or a silent failure is expensive. An iPaaS sits between those, if your staff will own the platform. If the simpler tool is enough, we will say so.",
  },
  {
    question: "Which systems can you connect?",
    answer:
      "Any system your company runs: SaaS, ERP, a custom or homegrown app, a database, a legacy or on-prem system, files and SFTP, webhooks, and AI. Names lower on this page are examples, not a menu and not partnerships. If it has an API, a database, or a file export, we can connect it.",
  },
  {
    question: "Can you connect a legacy or on-prem system?",
    answer:
      "Yes. We start with the interface the system already has: a vendor API, a database, a file export, SFTP, or a webhook. The business keeps running on that system while the integration is built. If the only reliable door is a file, the file is the integration.",
  },
  {
    question: "How do you keep AI from changing data we did not approve?",
    answer:
      "The model does not get a wide login. It gets a boundary: what it may read, what it may propose, and what it must not touch. A person approves a write. The read, the proposal, and the approval are logged. Your data is not used to train a public model. If we cannot name that boundary, we do not connect the model.",
  },
  {
    question: "What happens after the integration is live?",
    answer:
      "A monthly retainer can watch it, send failure alerts, fix what breaks when a vendor changes an API, and take the next change. Or you take the code, the logging, and the runbook and run it yourself. Either way you own the code and the documentation.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. You also own the field map and the runbook. Running the integration with us afterward does not change that. We do not keep a license that stops you from moving it.",
  },
  {
    question: "Do you work with companies outside Birmingham?",
    answer:
      "Yes. CornerstoneCode is based in Birmingham, Alabama, and we work nationwide and remote. Location does not decide whether an integration is a fit. The systems do.",
  },
  {
    question: "Are the software licenses included?",
    answer:
      "No. Salesforce, NetSuite, or whoever you already pay is a separate bill, paid to them. Our quote covers the integration: the sync, the workflow, the API, the monitoring, and the documentation. We do not resell their licenses, and a name on this page is not a partnership.",
  },
];
