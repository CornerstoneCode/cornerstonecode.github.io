import type { PillarSlug } from "@/lib/slugs";
import { CONVERSATION_CTA } from "@/lib/site";

/**
 * Productized first steps.
 * Dollar amounts are the low end suggested by the 1 Nov 2026 consultancy research,
 * not a confirmed CornerstoneCode fee schedule.
 *
 * Set SHOW_PRICES to false to hide every public price: pages, FAQs, llms.txt, and Offer schema.
 */
export const SHOW_PRICES = false;

export const FEE_CREDIT =
  "The fee is credited toward the next phase if you start that phase within 60 days.";

export const offerSlugs = [
  "integration-audit",
  "ai-readiness",
  "agent-pilot",
  "legacy-health-check",
  "build-blueprint",
  "architecture-review",
] as const;

export type OfferSlug = (typeof offerSlugs)[number];

export type Offer = {
  slug: OfferSlug;
  name: string;
  pillar: PillarSlug;
  alsoOn?: readonly PillarSlug[];
  length: string;
  /** Starting fee in USD. */
  priceFrom: number;
  summary: string;
  included: readonly string[];
  leaveWith: readonly string[];
  cta: string;
  llmsLine: string;
};

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const offers: readonly Offer[] = [
  {
    slug: "integration-audit",
    name: "Integration Audit",
    pillar: "connect",
    length: "2 weeks",
    // TODO(Mike): confirm price
    // Research low end of $5,000-$7,500.
    priceFrom: 5000,
    summary: "A map of the systems, the places records are typed twice, and a fixed price to connect them.",
    included: [
      "A map of the systems in scope and the records that should move",
      "Where people re-key data, where it drifts, and which reports cannot be trusted",
      "Failure points: duplicates, timing, and who owns a record",
      "A fixed-price plan for the build, when a build is the right next step",
    ],
    leaveWith: ["A system map", "A failure list", "A fixed-price build plan"],
    cta: "Start an Integration Audit",
    llmsLine: "Two-week map of the systems, the double entry, and a fixed-price plan to connect them.",
  },
  {
    slug: "ai-readiness",
    name: "AI Readiness Assessment",
    pillar: "ai",
    alsoOn: ["lead"],
    length: "2 weeks",
    // TODO(Mike): confirm price
    // Research low end of $5,000-$7,500.
    priceFrom: 5000,
    summary: "A ranked list of uses, the data and integration gaps, and a 90-day plan you can act on.",
    included: [
      "Use cases ranked by value, including the ones to skip",
      "Data and integration gaps that would stop an agent in production",
      "Governance, approval, and cost questions answered in writing",
      "A 90-day plan",
    ],
    leaveWith: ["A use-case ranking", "A gap list", "A 90-day plan"],
    cta: "Start an AI Readiness Assessment",
    llmsLine: "Two-week ranking of AI uses, integration gaps, and a 90-day plan.",
  },
  {
    slug: "agent-pilot",
    name: "Agent Pilot",
    pillar: "ai",
    length: "About 4 weeks",
    // TODO(Mike): confirm price
    // Research listed a fixed fee and a 3-4 week length, with no published number.
    // $12,000 is a low-end build fee, just above published integration builds that start at $10,000.
    priceFrom: 12000,
    summary: "One agent working in a production-like setting, with guardrails, evaluations, and an audit trail.",
    included: [
      "One agent against real systems or a production-like copy",
      "Guardrails: what it may do, what needs a person, and what is logged",
      "An evaluation set so a later change can be judged",
      "Cost controls and an audit trail",
    ],
    leaveWith: ["One working agent", "The evaluation set", "The approval rule and the log"],
    cta: "Start an Agent Pilot",
    llmsLine: "About four weeks for one agent in a production-like setting, with guardrails and evaluations.",
  },
  {
    slug: "legacy-health-check",
    name: "Legacy App Health Check",
    pillar: "modernize",
    length: "1 to 2 weeks",
    // TODO(Mike): confirm price
    // Research low end of $4,000-$6,000.
    priceFrom: 4000,
    summary: "What the application does, what would break, and a path that does not stop the business.",
    included: [
      "A plain account of what the application does today",
      "A risk register: knowledge, change, hosting, and release",
      "A rebuild or replacement path that keeps the operation moving",
      "A maintenance quote if we host it afterward",
    ],
    leaveWith: ["A risk register", "An upgrade path", "A maintenance quote"],
    cta: "Start a Legacy App Health Check",
    llmsLine: "One to two weeks for a risk register, an upgrade path, and a maintenance quote.",
  },
  {
    slug: "build-blueprint",
    name: "Build Blueprint",
    pillar: "build",
    length: "About 2 weeks",
    // TODO(Mike): confirm price
    // Research listed a fixed fee and a 1-2 week length, with no published number.
    // $7,500 matches a two-week senior teardown and covers a scoped spec plus a clickable prototype.
    priceFrom: 7500,
    summary: "A scoped spec, a clickable prototype of the main flows, and a fixed price to build the first release.",
    included: [
      "A scoped specification of the first release",
      "A clickable prototype of the main flows",
      "A fixed-price plan for the build",
    ],
    leaveWith: ["A specification", "A clickable prototype", "A fixed-price build plan"],
    cta: "Start a Build Blueprint",
    llmsLine: "About two weeks for a scoped spec, a clickable prototype, and a fixed-price build plan.",
  },
  {
    slug: "architecture-review",
    name: "Architecture Review",
    pillar: "lead",
    length: "1 to 2 weeks",
    // TODO(Mike): confirm price
    // Research listed a fixed fee and about a week, with no published number.
    // $5,000 matches the low end of the two-week senior assessments in the same research.
    priceFrom: 5000,
    summary: "A written verdict on a system or a plan, and a prioritized list of what to fix and what to leave.",
    included: [
      "A read of the system, the plan, or the risk you name",
      "A written verdict",
      "A prioritized fix list, including what not to do yet",
    ],
    leaveWith: ["A written verdict", "A prioritized fix list"],
    cta: "Start an Architecture Review",
    llmsLine: "One to two weeks for a written architecture verdict and a prioritized fix list.",
  },
];

const bySlug = new Map(offers.map((offer) => [offer.slug, offer]));

export function getOffer(slug: OfferSlug): Offer {
  const offer = bySlug.get(slug);
  if (!offer) {
    throw new Error(`Unknown offer: ${slug}`);
  }
  return offer;
}

export function offerPath(slug: OfferSlug): string {
  return `/offers#${slug}`;
}

export function formatUsd(amount: number): string {
  return usd.format(amount);
}

export function formatFromPrice(amount: number): string {
  return `From ${usd.format(amount)}`;
}

export function lowestStartingFee(): number {
  return Math.min(...offers.map((offer) => offer.priceFrom));
}

/** A sentence for FAQs. Omits the dollar amount when SHOW_PRICES is false. */
export function startingFeeSentence(slug: OfferSlug): string {
  const offer = getOffer(slug);
  if (!SHOW_PRICES) {
    return `It is a fixed scope (${offer.length}). The quote comes after a free call.`;
  }
  return `The starting fee is ${formatUsd(offer.priceFrom)}.`;
}

export function offersDescription(): string {
  if (!SHOW_PRICES) {
    return "Named first steps with a fixed scope: Integration Audit, AI Readiness Assessment, Agent Pilot, Legacy App Health Check, Build Blueprint, and Architecture Review. The quote comes after a free call. If you continue, that fee is credited toward the next phase.";
  }
  return `Fixed-fee first steps from ${formatUsd(lowestStartingFee())}: Integration Audit, AI Readiness Assessment, Agent Pilot, Legacy App Health Check, Build Blueprint, and Architecture Review. Credited toward the next phase.`;
}

/** Button on an offer card. Prices hidden: ask for a quote. Prices shown: open the named offer. */
export function offerQuoteAction(offer: Offer): { href: string; label: string } {
  if (!SHOW_PRICES) {
    return { href: "/contact", label: CONVERSATION_CTA };
  }
  return { href: offerPath(offer.slug), label: offer.cta };
}
