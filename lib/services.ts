export const serviceSlugs = ["build", "connect", "modernize", "lead"] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type Engagement = {
  title: string;
  detail: string;
};

export type Audience = {
  name: string;
  detail: string;
};

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** One sentence for cards and the services index. */
  summary: string;
  /** Positioning line shown under the service title. */
  tagline: string;
  /** Who this practice is often for, when we say so publicly. */
  fit: string;
  /** Longer explanation. Each string is a paragraph. */
  description: string[];
  includes: string[];
  engagements: Engagement[];
  /** Present for the home-page "who we help" section. */
  audience?: Audience;
  metaDescription: string;
};

export const services: readonly Service[] = [
  {
    slug: "build",
    name: "Build",
    summary:
      "Custom software, web and mobile applications, and the UX design that makes them usable.",
    tagline: "We build what you envision.",
    fit: "Often where startups begin.",
    description: [
      "Build is for a product or a tool that does not exist yet, or that exists only as a sketch. We design the experience and then implement it: web applications, mobile applications, and custom software shaped to the problem rather than to a template.",
      "The aim is something you can put in front of real users. Scope stays tied to that first useful release, with a path to keep going if the idea holds.",
    ],
    includes: [
      "Custom software for a specific operation or product",
      "Web applications",
      "Mobile applications",
      "UX design, from flows through the interface",
      "A release you can ship, not only a prototype deck",
    ],
    engagements: [
      {
        title: "Product build",
        detail:
          "A new web or mobile product, scoped so the first release is real and the architecture can take a second one.",
      },
      {
        title: "UX and interface",
        detail:
          "Flows, screens, and a design that engineering can build against — on its own, or as the front of a build.",
      },
      {
        title: "Custom tool",
        detail:
          "Internal software when a spreadsheet or an off-the-shelf product is no longer honest about the work.",
      },
    ],
    audience: {
      name: "Startups",
      detail:
        "A first product, a mobile app, or the custom software a young company is betting on. The engagement is sized to what you can ship.",
    },
    metaDescription:
      "Custom software, web and mobile apps, and UX design for teams that need what they envision actually built.",
  },
  {
    slug: "connect",
    name: "Connect",
    summary:
      "Integrations between SaaS and line-of-business systems, APIs, reporting, and MCP servers for AI agents.",
    tagline: "We connect your SaaS systems.",
    fit: "Often where mid-size companies begin.",
    description: [
      "Connect is the work between the products you already run. We design APIs, move data where decisions are made, and build reporting people can trust. The goal is fewer re-typed records and a clearer picture of the operation.",
      "When an AI agent needs to act on a live system, we build an MCP server that connects the agent to that system with an explicit boundary. The agent reaches what it is allowed to reach, and nothing else is implied.",
    ],
    includes: [
      "Integrations between SaaS products and line-of-business systems",
      "API design and implementation",
      "Data movement and operational reporting",
      "MCP servers that connect AI agents to real systems",
    ],
    engagements: [
      {
        title: "System integration",
        detail:
          "Two or more products that should share customers, orders, or operational records without someone re-entering them.",
      },
      {
        title: "APIs and reporting",
        detail:
          "An interface other systems can call, and a report that reflects the same numbers the business argues from.",
      },
      {
        title: "Agent connectivity",
        detail:
          "An MCP server for a specific system, so an AI agent can read or act inside a boundary you can explain.",
      },
    ],
    audience: {
      name: "Mid-size companies",
      detail:
        "The tools are already in place. The work is making them share data, expose APIs, and — where it helps — give an AI agent a controlled way in.",
    },
    metaDescription:
      "Integrations across SaaS and line-of-business systems, APIs, reporting, and MCP servers that connect AI agents to real systems.",
  },
  {
    slug: "modernize",
    name: "Modernize",
    summary:
      "Bring a legacy application forward, then host and maintain it — including the path that ships changes.",
    tagline: "We modernize the application, then host and maintain it.",
    fit: "For software that still runs the business and is hard to change.",
    description: [
      "Modernize is for an application people depend on and engineers hesitate to touch. We update the application itself: its structure, the interface, and the way a change gets from a commit to a running system.",
      "When you want that application looked after, we host and maintain it. That includes the delivery pipeline — continuous integration and continuous delivery — so a release is a repeatable step. The engagement is the application and its care, for as long as you want a partner on it.",
    ],
    includes: [
      "Modernizing legacy applications so they can be changed with less risk",
      "Interface updates that match how the application is used now",
      "Hosting and maintenance after the application is ready",
      "DevOps and CI/CD so releases are repeatable",
      "A retainer when you want the same people to stay with the system",
    ],
    engagements: [
      {
        title: "Application modernization",
        detail:
          "A legacy application brought onto a structure and interface a current team can own, without a rewrite for its own sake.",
      },
      {
        title: "Managed hosting",
        detail:
          "We host the application and keep it maintained: patching, operational care, and a person to call when it misbehaves.",
      },
      {
        title: "Delivery pipeline",
        detail:
          "CI/CD around the application so a change is built, checked, and released the same way every time.",
      },
    ],
    metaDescription:
      "Modernize legacy applications, then host and maintain them, including CI/CD. Application work and managed hosting.",
  },
  {
    slug: "lead",
    name: "Lead",
    summary:
      "Fractional CTO and engineering leadership, architecture reviews, technical due diligence, and AI strategy.",
    tagline: "We put AI into production, safely, at scale.",
    fit: "Often where enterprises begin.",
    description: [
      "Lead is a principal in the room when you do not need, or do not yet want, a full-time executive hire. The work covers fractional CTO responsibilities, engineering leadership, architecture reviews, and technical due diligence.",
      "For AI, the question is readiness. We help decide what should go into production, what should not, and what has to be true first: governance, security, and guardrails, and a path from a pilot to ordinary use at the scale of the organization.",
    ],
    includes: [
      "Fractional CTO and engineering leadership",
      "Architecture reviews",
      "Technical due diligence",
      "AI strategy and readiness",
      "Governance, security, and guardrails for production AI",
      "A deliberate path from pilot to production",
    ],
    engagements: [
      {
        title: "Fractional leadership",
        detail:
          "An ongoing seat for architecture and engineering decisions, sized to the weeks the company actually needs.",
      },
      {
        title: "Review or diligence",
        detail:
          "An independent read of a system, a plan, or a technology risk — before a build, a purchase, or a commitment.",
      },
      {
        title: "AI in production",
        detail:
          "Strategy and readiness for AI that has to leave the pilot: governance, security, guardrails, and the operating model around it.",
      },
    ],
    audience: {
      name: "Enterprises",
      detail:
        "Leadership, architecture, and a path from pilot to production. Governance, security, and guardrails are part of the work, not a later phase.",
    },
    metaDescription:
      "Fractional CTO, architecture reviews, technical due diligence, and AI strategy with governance, security, and guardrails.",
  },
];

const bySlug = new Map(services.map((service) => [service.slug, service]));

export function getService(slug: string): Service | undefined {
  return bySlug.get(slug as ServiceSlug);
}

export function servicePath(slug: ServiceSlug): string {
  return `/services/${slug}`;
}

export function isServiceSlug(slug: string): slug is ServiceSlug {
  return bySlug.has(slug as ServiceSlug);
}
