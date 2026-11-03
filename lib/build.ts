import type { Faq } from "@/lib/faqs";
import { FEE_CREDIT, startingFeeSentence } from "@/lib/offers";

export const BUILD_TITLE =
  "Custom Software Development | Birmingham, AL & Remote | CornerstoneCode";

export const BUILD_META_DESCRIPTION =
  "Bespoke software for any platform, any device, any complexity. A straight answer on build versus buy. Senior US developers. Birmingham, AL and remote.";

/** A sentence answer engines can quote. */
export const BUILD_DEFINITION =
  "CornerstoneCode builds bespoke software for any platform, any device, and any complexity: web, desktop, and mobile applications, the APIs behind them, and AI features inside the product.";

export const BUILD_H1 = "We build custom software for your business.";

export const BUILD_LINE = "Bespoke software for any platform, any device, any complexity.";

export const BUILD_SUBHEAD =
  "Web, desktop, and mobile applications, internal tools, APIs, and AI features inside the product. Senior US-based developers, at competitive rates.";

export const BUILD_VISUAL_TEXT =
  "A field of identical graphite blocks. One block is cut into a faceted cornerstone, lit from within, and set into the corner of a foundation. Sample software on the stones that follow: a web operations view, a phone checklist, an event stream, and an assistant that waits for a person.";

export const buyWhen = [
  "The job is commodity. Email and payroll are in this group.",
  "A product already matches the workflow, and the seat count stays small.",
  "The business will not outgrow what it buys.",
] as const;

export const buildComparison = [
  {
    topic: "Fits the workflow",
    buy: "The team adapts to the product.",
    build: "The software follows the work.",
  },
  {
    topic: "Ownership",
    buy: "The vendor holds the system.",
    build: "You own the software and the data.",
  },
  {
    topic: "Licenses",
    buy: "A fee for every seat.",
    build: "No per-seat license that grows with headcount.",
  },
  {
    topic: "The systems you already run",
    buy: "The connections the vendor offers.",
    build: "Wired to the systems you already use.",
  },
  {
    topic: "Advantage",
    buy: "A competitor can subscribe.",
    build: "A competitor cannot buy the same system.",
  },
  {
    topic: "Roadmap",
    buy: "Set by the vendor.",
    build: "Set by you.",
  },
  {
    topic: "When the business changes",
    buy: "You wait on their release.",
    build: "The software changes with the work.",
  },
] as const;

export const whyBuild = [
  "The software fits the work.",
  "You own the code and the data.",
  "The price does not grow with every seat.",
  "The next change is yours to schedule.",
] as const;

export const platforms = [
  { title: "Web apps", frame: "web" },
  { title: "iOS and Android", frame: "phone" },
  { title: "Desktop", frame: "desktop" },
  { title: "Internal tools", frame: "portal" },
  { title: "APIs", frame: "api" },
  { title: "AI in the product", frame: "ai" },
] as const;

export const buildPractices = [
  { title: "Modern stacks", detail: "Typed code and a current framework." },
  { title: "Security", detail: "Least-privilege access. Secrets stay out of the code." },
  { title: "Testing", detail: "Automated checks on the paths people use." },
  { title: "Accessibility", detail: "Keyboard, contrast, labels, and names." },
  { title: "Documentation", detail: "A written account of how it runs." },
  { title: "You own the code", detail: "The repository, the design, and the notes." },
] as const;

export const buildCostDrivers = [
  "Which surfaces are in the first release: web, desktop, mobile",
  "How much of the product that release includes",
  "The systems it has to reach",
  "Interface design, through a clickable prototype",
  "Security, testing, and accessibility in the scope",
] as const;

export const buildFaqs: readonly Faq[] = [
  {
    question: "Why build software instead of buying it?",
    answer:
      "Off-the-shelf software fits a general workflow and charges per seat. Custom software fits your workflow. You own the code and the data, and a competitor cannot subscribe to the same system. The roadmap is yours.",
  },
  {
    question: "When is buying software the better choice?",
    answer:
      "Buying is the better choice for commodity needs the whole market shares, such as email and payroll. Custom software is for the workflow that is specific to the business.",
  },
  {
    question: "What custom software do you build?",
    answer:
      "Web apps, desktop apps, and iOS and Android apps, plus internal tools, portals, APIs, and AI features inside the product. You own the code.",
  },
  {
    question: "How long does a custom software project take?",
    answer: `The length is part of the written quote. It follows the size of the first release and the systems it has to reach. When the specification is not written yet, the first step is a Build Blueprint. ${startingFeeSentence("build-blueprint")} You leave with a specification, a clickable prototype, and a fixed written quote for the build.`,
  },
  {
    question: "What drives the cost of a custom build?",
    answer: `Which of web, desktop, and mobile are in the first release, how much of the product that release includes, the systems it has to reach, the depth of the interface, and the security, testing, and accessibility in the scope. The work is senior and US-based, at competitive rates. A free call, then a fixed written quote. ${FEE_CREDIT}`,
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. You also own the design and the documentation. A retainer afterward does not change that.",
  },
  {
    question: "Can you build AI into the product?",
    answer:
      "Yes. Search, drafting, and assistants can sit inside the software. A person approves a change, and the approval is logged. Your data is not used to train a public model.",
  },
  {
    question: "What happens after the first release?",
    answer:
      "You can stop, with the software and the documentation. Or a monthly retainer covers hosting, maintenance, and the next change. CornerstoneCode is based in Birmingham, Alabama, and works nationwide and remote.",
  },
];
