import { FEE_CREDIT, SHOW_PRICES, formatUsd, lowestStartingFee } from "@/lib/offers";
import { PRINCIPAL_NAME, PRINCIPAL_ROLE } from "@/lib/site";

export type Faq = {
  question: string;
  answer: string;
};

const pricingAnswer = SHOW_PRICES
  ? `Starter offers are published, from ${formatUsd(lowestStartingFee())}. Each one is a fixed fee for a named scope and a named length. ${FEE_CREDIT} The build or integration after that is priced from the assessment, as a fixed scope.`
  : `Each starter offer is a fixed scope. You receive the quote after a call, and it depends on the systems and the work. ${FEE_CREDIT}`;

export const serviceFaqs: readonly Faq[] = [
  {
    question: "What software services do you offer?",
    answer:
      "Connect integrates SaaS and ERP systems. AI is governed production agents. Modernize and build covers aging applications and custom software, and both pages stay available. Open source is the MIT projects we maintain in public: HeyPocket Sync, EntityFrameworkCore.Sqlite.Concurrency, and DeploySlim, with custom extensions and commercial support. Lead is fractional CTO and technical leadership.",
  },
  {
    question: "How do you price a project?",
    answer: pricingAnswer,
  },
  {
    question: "Can the work continue after the first release?",
    answer:
      "Yes. Run is a monthly retainer: hosting and maintenance for an application, or managed care for an integration. A fractional CTO retainer, one or two days a week and month to month, can run beside that or on its own.",
  },
];

export const contactFaqs: readonly Faq[] = [
  {
    question: "Where is CornerstoneCode based, and do you work remotely?",
    answer:
      "CornerstoneCode is based in Birmingham, Alabama. We meet across the metro, including Hoover, Vestavia Hills, Homewood, Mountain Brook, Trussville, and Pelham, and we work with teams in Tuscaloosa and Huntsville. Clients elsewhere are remote. Location does not decide whether an engagement is a fit.",
  },
  {
    question: "Who does the work?",
    answer:
      `CornerstoneCode is led by ${PRINCIPAL_NAME}, ${PRINCIPAL_ROLE}. He leads every engagement and is accountable for it. If a project does not make sense, we say so, and you keep the scoping notes.`,
  },
  {
    question: "What is an MCP server?",
    answer:
      "MCP (Model Context Protocol) is a bounded connection between an AI agent and a system you already run. It names what the agent may read, what it may change, and what it must leave alone. We build that server when an agent needs a live system. The integration underneath it is Connect.",
  },
];

export const offerFaqs: readonly Faq[] = [
  {
    question: SHOW_PRICES ? "Are these the full project prices?" : "How do you quote a first step?",
    answer: SHOW_PRICES
      ? `No. These are the fixed-fee first steps, from ${formatUsd(lowestStartingFee())}. The build, integration, or retainer that follows is priced from what the assessment finds, as a fixed scope. You approve that price before the next phase starts.`
      : "Each named offer is a fixed scope. The quote depends on the systems and the work, and you get it after a free call. If you continue within 60 days, the fee for that step is credited toward the next phase.",
  },
  {
    question: "Is the fee credited if we continue?",
    answer: FEE_CREDIT,
  },
  {
    question: "What if the assessment says we should not proceed?",
    answer:
      "We say so. You keep the notes: the map, the spec, the risk register, or the verdict. The fee for the assessment still stands. A stopped project is a valid outcome.",
  },
  {
    question: "Who does the assessment?",
    answer: "CornerstoneCode is led by Mike Gotfryd, Founder & Principal. He leads the assessment and is accountable for the result.",
  },
  {
    question: "How do we start?",
    answer:
      "Start a conversation. Bring the systems, the application, or the decision. If a starter offer is the right next step, we name it then.",
  },
];
