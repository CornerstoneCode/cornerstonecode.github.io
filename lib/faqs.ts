import type { ServiceSlug } from "@/lib/services";

export type Faq = {
  question: string;
  answer: string;
};

export const PRICING_ANSWER =
  "Work is scoped and quoted after a short discovery conversation. There is no published rate card or fixed timeline. The price follows the shape of the engagement.";

export const homeFaqs: readonly Faq[] = [
  {
    question: "Where is CornerstoneCode based, and do you work remotely?",
    answer:
      "CornerstoneCode is based in Birmingham, Alabama. The practice serves clients nationwide and remote. Location does not decide whether an engagement is a fit.",
  },
  {
    question: "What software services do you offer?",
    answer:
      "Four pillars: Build for custom software and apps, Connect for SaaS, API, and AI integration, Modernize for legacy applications plus hosting and maintenance, and Lead for fractional CTO and AI strategy. AI runs through all four.",
  },
  {
    question: "How do you price a project?",
    answer: PRICING_ANSWER,
  },
  {
    question: "Does AI run through every engagement?",
    answer:
      "AI is part of the practice, not a separate offer. It shows up in products, in MCP servers that connect agents to real systems, in what a modernized application can take on, and in the leadership decision about what should go into production.",
  },
  {
    question: "Can the work continue after the first release?",
    answer:
      "Yes. An ongoing retainer covers hosting, maintenance, and the next change after a release. It is available on any pillar.",
  },
];

export const serviceFaqs: Record<ServiceSlug, readonly Faq[]> = {
  build: [
    {
      question: "What is custom software development at CornerstoneCode?",
      answer:
        "It is the design and build of web applications, mobile applications, and internal tools shaped to one operation. The result is a first release people can use, with an architecture that can take a second.",
    },
    {
      question: "Do you build web apps and mobile apps?",
      answer:
        "Yes. Build covers web applications, mobile applications, and custom software that is neither. Interface design is part of the same engagement when the product needs it.",
    },
    {
      question: "How do you price a custom software project?",
      answer: PRICING_ANSWER,
    },
    {
      question: "Who is custom software development for?",
      answer:
        "Usually startups, and any team that needs a product or an internal tool that off-the-shelf software does not cover. The tagline for that work is: we build what you envision.",
    },
    {
      question: "Do you design the interface as well as build the software?",
      answer:
        "Yes, when the engagement needs it. Flows and screens are designed so engineering can build against them, either as the front of a build or as a focused interface engagement.",
    },
  ],
  connect: [
    {
      question: "What is an MCP server and why would my business need one?",
      answer:
        "An MCP server is a bounded connection between an AI agent and a real system. A business needs one when an agent should read or act in that system, and nothing past an explicit boundary. CornerstoneCode builds that server for the system you name.",
    },
    {
      question: "What are SaaS, API, and AI integration services?",
      answer:
        "They connect products you already pay for with line-of-business systems: APIs, data movement, reporting, and, when an agent is involved, an MCP server. The aim is fewer re-typed records and numbers people can trust.",
    },
    {
      question: "Which kinds of systems do you connect?",
      answer:
        "SaaS products and the line-of-business systems next to them. The engagement names the systems, the records that should move, and whether an agent is allowed to reach any of them.",
    },
    {
      question: "How do you price an integration?",
      answer: PRICING_ANSWER,
    },
    {
      question: "Does every integration include an AI agent?",
      answer:
        "No. Many Connect engagements are APIs, data movement, and reporting only. An MCP server is added when an agent needs a live system and the boundary can be stated.",
    },
  ],
  modernize: [
    {
      question: "What is legacy application modernization?",
      answer:
        "It is updating an application the business still depends on: its structure, its interface, and the pipeline that ships a change. The point is a system a current team can change, not a rewrite for its own sake.",
    },
    {
      question: "Do you host and maintain the apps you modernize?",
      answer:
        "Yes. Managed hosting is part of Modernize. After the application is ready, CornerstoneCode can host it and keep it maintained: patching, operational care, and a person to call.",
    },
    {
      question: "What is included in managed hosting?",
      answer:
        "Hosting the application, maintenance after it is running, and the CI/CD pipeline that makes a release repeatable. A retainer can keep the same practice on the system.",
    },
    {
      question: "How do you price modernization and hosting?",
      answer: PRICING_ANSWER,
    },
    {
      question: "What happens after the application is updated?",
      answer:
        "You can take the application back with the pipeline in place, or CornerstoneCode can host and maintain it. Either way, the engagement is the application and its care, not a handoff with no owner.",
    },
  ],
  lead: [
    {
      question: "What does a fractional CTO do?",
      answer:
        "A fractional CTO holds the architecture and engineering decisions a company needs, without a full-time executive hire. The seat is sized to the weeks the company actually needs, and the principal doing the work is Mike Gotfryd.",
    },
    {
      question: "What is AI strategy consulting?",
      answer:
        "It is the decision about what should go into production, what should not, and what has to be true first: governance, security, and guardrails, plus a path from a pilot into ordinary use.",
    },
    {
      question: "How do you take AI from a pilot into production?",
      answer:
        "Readiness comes before scale. The work names the governance, security, and guardrails, then the operating steps that move a pilot into production the organization can run.",
    },
    {
      question: "Do you perform architecture reviews and technical due diligence?",
      answer:
        "Yes. Lead includes an independent read of a system, a plan, or a technology risk, before a build, a purchase, or another commitment.",
    },
    {
      question: "How do you price fractional leadership?",
      answer: PRICING_ANSWER,
    },
  ],
};
