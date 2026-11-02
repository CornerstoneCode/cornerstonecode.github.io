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
  summary: string;
  tagline: string;
  fit: string;
  description: string[];
  includes: string[];
  engagements: Engagement[];
  audience?: Audience;
  /** Search-facing page title and H1. The pillar name stays the eyebrow. */
  seoTitle: string;
  /** Two or three sentences answer engines can quote, directly under the H1. */
  definition: string[];
  metaDescription: string;
};

export const services: readonly Service[] = [
  {
    slug: "build",
    name: "Build",
    summary: "Web and mobile products, and the interface they need.",
    tagline: "We build what you envision.",
    fit: "Startups",
    description: [
      "A product or an internal tool that has to exist. We design the interface and build the software: web, mobile, and custom systems shaped to the work.",
      "Scope stays on a first release people can use. The architecture is fit for a second one.",
    ],
    includes: [
      "Custom software for one operation or product",
      "Web applications",
      "Mobile applications",
      "Interface design, from the flow to the screen",
      "A release people can use",
    ],
    engagements: [
      {
        title: "Product build",
        detail: "A new web or mobile product, scoped to a first release that can take a second.",
      },
      {
        title: "Interface",
        detail: "Flows and screens engineering can build against, alone or as the front of a build.",
      },
      {
        title: "Custom tool",
        detail: "Internal software when a spreadsheet is no longer honest about the work.",
      },
    ],
    audience: {
      name: "Startups",
      detail: "A first product, a mobile app, or the tool the company is betting on.",
    },
    seoTitle: "Custom Software & App Development",
    definition: [
      "Custom software and app development is how CornerstoneCode designs and builds the web apps, mobile apps, and internal tools a business runs on.",
      "It is for startups and teams that need what they envision shipped. You get the interface, the software behind it, and a first release people can use.",
    ],
    metaDescription:
      "Custom software and app development from Birmingham, Alabama, for clients nationwide and remote. Web apps, mobile apps, and a first release people use.",
  },
  {
    slug: "connect",
    name: "Connect",
    summary: "SaaS and line-of-business integrations, APIs, reporting, and MCP servers.",
    tagline: "We connect your SaaS systems.",
    fit: "Mid-size companies",
    description: [
      "The products are already in place. We connect them: APIs, data movement, and reporting that matches the operation.",
      "When an agent needs a live system, we build the MCP server that exposes that system and nothing past it.",
    ],
    includes: [
      "SaaS and line-of-business integrations",
      "API design and implementation",
      "Data movement and operational reporting",
      "MCP servers with an explicit boundary",
    ],
    engagements: [
      {
        title: "System integration",
        detail: "Two or more products sharing records without someone typing them twice.",
      },
      {
        title: "APIs and reporting",
        detail: "An interface other systems can call, and a report that uses the same numbers.",
      },
      {
        title: "Agent connectivity",
        detail: "An MCP server for one system, so an agent can act inside a boundary you can name.",
      },
    ],
    audience: {
      name: "Mid-size",
      detail: "Systems that should share data, and an MCP server where an agent needs a boundary.",
    },
    seoTitle: "SaaS, API & AI Integration Services",
    definition: [
      "SaaS, API, and AI integration services connect the products and line-of-business systems a company already runs, including APIs, data movement, reporting, and MCP servers.",
      "It is for mid-size companies whose tools do not share data. You get the integration and, when an agent needs a live system, an MCP server with an explicit boundary.",
    ],
    metaDescription:
      "SaaS, API, and AI integration services, including MCP servers, from Birmingham, Alabama. For companies nationwide and remote whose systems do not share data.",
  },
  {
    slug: "modernize",
    name: "Modernize",
    summary: "A legacy application brought current, then hosted and maintained.",
    tagline: "We modernize the application, then host and maintain it.",
    fit: "Applications the business still runs",
    description: [
      "An application people depend on, and engineers hesitate to change. We update its structure, its interface, and the pipeline that ships a change.",
      "Then we host and maintain it. CI/CD is part of that care. The engagement is the application and its upkeep.",
    ],
    includes: [
      "Structure and interface of a legacy application",
      "Hosting and maintenance",
      "CI/CD so a release is repeatable",
      "A retainer on the same system",
    ],
    engagements: [
      {
        title: "Application modernization",
        detail: "A legacy application a current team can change, without a rewrite for its own sake.",
      },
      {
        title: "Managed hosting",
        detail: "We host the application and keep it maintained: patching, care, and a person to call.",
      },
      {
        title: "Delivery pipeline",
        detail: "CI/CD so a change is built, checked, and released the same way each time.",
      },
    ],
    seoTitle: "Legacy Application Modernization & Managed Hosting",
    definition: [
      "Legacy application modernization and managed hosting updates an application the business still runs, then hosts and maintains it.",
      "It is for teams whose software is essential and hard to change. You get a current application, hosting and maintenance, and a CI/CD pipeline so a release is repeatable.",
    ],
    metaDescription:
      "Legacy application modernization and managed hosting from Birmingham, Alabama. Nationwide and remote. Includes the application, hosting, maintenance, and CI/CD.",
  },
  {
    slug: "lead",
    name: "Lead",
    summary: "Fractional CTO, architecture reviews, technical due diligence, and AI readiness.",
    tagline: "We put AI into production, safely, at scale.",
    fit: "Enterprises",
    description: [
      "A principal for architecture and engineering decisions, without a full-time executive hire. Reviews and technical due diligence when you need an outside read.",
      "For AI, readiness comes first: governance, security, guardrails, and a path from a pilot into ordinary production use.",
    ],
    includes: [
      "Fractional CTO and engineering leadership",
      "Architecture reviews",
      "Technical due diligence",
      "AI readiness: governance, security, and guardrails",
      "A path from pilot to production",
    ],
    engagements: [
      {
        title: "Fractional leadership",
        detail: "An ongoing seat for architecture and engineering decisions, sized to the weeks you need.",
      },
      {
        title: "Review or diligence",
        detail: "An independent read of a system, a plan, or a technology risk before a commitment.",
      },
      {
        title: "AI in production",
        detail: "Readiness for AI that has to leave the pilot: governance, security, and guardrails.",
      },
    ],
    audience: {
      name: "Enterprise",
      detail: "Governance, security, and guardrails on the way from a pilot to production.",
    },
    seoTitle: "Fractional CTO & AI Strategy Consulting",
    definition: [
      "Fractional CTO and AI strategy consulting is engineering leadership without a full-time executive hire: architecture, technical due diligence, and a path for AI from pilot to production.",
      "It is for enterprises that need a principal in the room. You get judgment, a review or an ongoing seat, and a production plan with governance, security, and guardrails.",
    ],
    metaDescription:
      "Fractional CTO and AI strategy consulting from Birmingham, Alabama, for enterprises nationwide and remote. Architecture reviews, diligence, and production AI.",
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

export function serviceCode(slug: ServiceSlug): string {
  const index = serviceSlugs.indexOf(slug);
  return String(index + 1).padStart(2, "0");
}
