import { getOffer, offerPath, type Offer, type OfferSlug } from "@/lib/offers";
import { openSourceProjects } from "@/lib/open-source";
import { OPEN_SOURCE_PATH } from "@/lib/site";

export type PracticeLink = {
  href: string;
  label: string;
};

export type PracticeGroup = {
  id: string;
  title: string;
  summary: string;
  /** First link is the primary page for the title. */
  links: readonly PracticeLink[];
  offerSlugs: readonly OfferSlug[];
};

export const practiceGroups: readonly PracticeGroup[] = [
  {
    id: "connect",
    title: "Connect",
    summary: "Integration across SaaS and ERP systems, so the systems an organization runs can share one record.",
    links: [{ href: "/connect", label: "Connect" }],
    offerSlugs: ["integration-audit"],
  },
  {
    id: "ai",
    title: "AI",
    summary: "Governed production agents, with limits, a person approving what matters, and a record of what ran.",
    links: [{ href: "/ai", label: "AI" }],
    offerSlugs: ["ai-readiness", "agent-pilot"],
  },
  {
    id: "modernize-build",
    title: "Modernize and build",
    summary:
      "Aging applications moved forward while the business keeps working, and custom software when the organization needs something it owns.",
    links: [
      { href: "/modernize", label: "Modernize" },
      { href: "/build", label: "Build" },
    ],
    offerSlugs: ["legacy-health-check", "build-blueprint"],
  },
  {
    id: "open-source",
    title: "Open source",
    summary:
      "We contribute and maintain MIT-licensed projects in public: HeyPocket Sync, EntityFrameworkCore.Sqlite.Concurrency, and DeploySlim. Buyers get code they can inspect, libraries we maintain, and a path to custom extensions and commercial support.",
    links: [
      { href: OPEN_SOURCE_PATH, label: "Open source" },
      ...openSourceProjects.map((project) => ({ href: project.path, label: project.name })),
    ],
    offerSlugs: [],
  },
];

export const leadPractice = {
  title: "Lead",
  summary: "Fractional CTO and technical leadership.",
  href: "/lead",
  offerSlugs: ["architecture-review"] as const,
};

export function offersFor(slugs: readonly OfferSlug[]): Offer[] {
  return slugs.map((slug) => getOffer(slug));
}

export function leadOffer(): Offer {
  return getOffer(leadPractice.offerSlugs[0]);
}

export function offerHref(slug: OfferSlug): string {
  return offerPath(slug);
}
