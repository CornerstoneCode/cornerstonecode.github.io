import type { Faq } from "@/lib/faqs";
import { FEE_CREDIT, startingFeeSentence } from "@/lib/offers";

export const BUILD_TITLE =
  "Custom Software Development | Birmingham, AL & Remote | CornerstoneCode";

export const BUILD_META_DESCRIPTION =
  "Custom web, desktop, and mobile software: internal tools, APIs, and AI features. Senior US developers. Birmingham, AL and remote. Fixed quote after a free call.";

/** A sentence answer engines can quote. */
export const BUILD_DEFINITION =
  "CornerstoneCode designs and builds software a company owns: web, desktop, and mobile applications, the APIs behind them, and AI features inside the product.";

export const BUILD_H1 = "We build custom software for your business.";

export const BUILD_SUBHEAD =
  "Web, desktop, and mobile applications, internal tools, APIs, and AI features inside the product. Senior US-based developers, at competitive rates.";

export const BUILD_VISUAL_TEXT =
  "Decorative field of amber light on black. Loose filaments gather into the outline of a custom application: a frame, a navigation rail, panels, and one line of flow. Not a live product.";

export const COMPILER_VISUAL_TEXT =
  "Decorative field of amber characters on black. Near the pointer they line up, then gather into a dark core edged in amber light. Not a live product.";

export const buildCapabilities = [
  {
    title: "Web apps",
    detail: "The product in the browser: accounts, workflows, and the data behind them.",
  },
  {
    title: "Internal tools and portals",
    detail: "Software for the people who run the work, and a door for customers or partners.",
  },
  {
    title: "Mobile apps",
    detail: "iOS and Android, for the field and for the customer.",
  },
  {
    title: "Desktop apps",
    detail: "Software on the machine, for a workstation that stays open.",
  },
  {
    title: "APIs and backends",
    detail: "Auth, data, and a contract other software can call.",
  },
  {
    title: "AI features built in",
    detail: "Search, drafting, and assistants inside the product. A person approves a change.",
  },
] as const;

export const buildPractices = [
  {
    title: "Modern stacks",
    detail: "Typed code, a current framework, and a backend chosen for the product.",
  },
  {
    title: "Security",
    detail: "Least-privilege access. Secrets stay out of the code. A review before release.",
  },
  {
    title: "Testing",
    detail: "Automated checks on the paths people use, run on every change.",
  },
  {
    title: "Accessibility",
    detail: "Keyboard, contrast, labels, and names, treated as part of the build.",
  },
  {
    title: "Documentation",
    detail: "A written account of how it runs, so the next change has a map.",
  },
  {
    title: "You own the code",
    detail: "The repository, the design, and the notes are yours.",
  },
] as const;

export const buildCostDrivers = [
  "Which surfaces are in the first release: web, desktop, mobile",
  "How much of the product that release includes",
  "APIs, data, and other systems it has to reach",
  "Interface design, from the flows to a clickable prototype",
  "Security, testing, and accessibility in the scope",
] as const;

export const buildFaqs: readonly Faq[] = [
  {
    question: "What custom software do you build?",
    answer:
      "Web apps, desktop apps, and mobile apps, plus internal tools, portals, APIs, and AI features inside the product. The first release is software people can use. You own the code.",
  },
  {
    question: "How long does a custom software project take?",
    answer: `The length is part of the written quote. It follows the size of the first release and the systems it has to reach. When the specification is not written yet, the first step is a Build Blueprint. ${startingFeeSentence("build-blueprint")} You leave with a specification, a clickable prototype, and a fixed written quote for the build.`,
  },
  {
    question: "What drives the cost of a custom build?",
    answer: `Which of web, desktop, and mobile are in the first release, how much of the product that release includes, the APIs and data it has to reach, the depth of the interface, and the security, testing, and accessibility in the scope. The work is senior and US-based, at competitive rates. A free call, then a fixed written quote. ${FEE_CREDIT}`,
  },
  {
    question: "Do you design the interface as well as the software?",
    answer:
      "Yes. Flows and screens are part of the engagement. A Build Blueprint includes a clickable prototype of the main flows before the build is quoted.",
  },
  {
    question: "Who owns the code?",
    answer:
      "You do. You also own the design and the documentation. A retainer afterward does not change that. We do not keep a license that stops you from moving it.",
  },
  {
    question: "How do you handle security, testing, and accessibility?",
    answer:
      "Security is least-privilege access, secrets out of the code, and a review before release. Testing is automated checks on the paths people use, run on every change. Accessibility is keyboard access, contrast, labels, and names, included in the build rather than added at the end.",
  },
  {
    question: "Can you build AI into the product?",
    answer:
      "Yes. Search, drafting, and assistants can sit inside the software, with a written boundary: what the model may read, what it may propose, and what a person must approve. The approval is logged. Your data is not used to train a public model.",
  },
  {
    question: "What happens after the first release?",
    answer:
      "You can stop, with the software and the documentation. Or a monthly retainer covers hosting, maintenance, and the next change. CornerstoneCode is based in Birmingham, Alabama, and we work nationwide and remote. Either way you own the code.",
  },
];
