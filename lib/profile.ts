/** Lead line from Mike's Sessionize bio. No employer names. */
export const showcaseLead =
  "Mike Gotfryd is a software engineering leader who turns complex business challenges into reliable, scalable enterprise systems.";

export const showcaseBackground =
  "I have led software engineering teams across enterprise applications, cloud modernization, federated identity, and more than 30 SaaS integrations. I partner with senior and executive leaders to move AI from early GenAI pilots into governed production platforms, multi-agent architectures, and AI-assisted engineering workflows. I publish my open source work as CornerstoneCode on GitHub.";

export const showcaseCommunity =
  "I am a Strategic AI Program Advisor for the UAB Collat School of Business and a Junior Board Member for The Exceptional Foundation. I mentor developers into senior and leadership roles, I take part in Birmingham community events, and I am a .NET Foundation member.";

export const showcaseStage =
  "On stage I work at the intersection of people, business, and engineering. I share practical blueprints for building custom enterprise software, untangling legacy integrations, and deploying production AI that makes organizations run better.";

/** Employer-free speaker bios for conference organizers. */
export const speakerShortBio =
  "Mike Gotfryd is a software engineering leader in Birmingham, AL. He turns complex business challenges into reliable, scalable enterprise systems and production AI. He publishes open source as CornerstoneCode. He is a Strategic AI Program Advisor for the UAB Collat School of Business, a Junior Board Member for The Exceptional Foundation, and a .NET Foundation member.";

export const speakerLongBio =
  "Mike Gotfryd is a software engineering leader in Birmingham, AL, who turns complex business challenges into reliable, scalable enterprise systems. He has led software engineering teams across enterprise applications, cloud modernization, federated identity, and more than 30 SaaS integrations. He partners with senior and executive leaders to move AI from early GenAI pilots into governed production platforms, multi-agent architectures, and AI-assisted engineering workflows. He publishes open source as CornerstoneCode on GitHub. On stage he works at the intersection of people, business, and engineering, sharing practical blueprints for building custom enterprise software, untangling legacy integrations, and deploying production AI that makes organizations run better. He is a Strategic AI Program Advisor for the UAB Collat School of Business and a Junior Board Member for The Exceptional Foundation. He mentors developers into senior and leadership roles, takes part in Birmingham community events, and is a .NET Foundation member.";

export const communityItems = [
  "Strategic AI Program Advisor, UAB Collat School of Business",
  "Junior Board Member, The Exceptional Foundation",
  "Mentoring developers into senior and leadership roles",
  "Birmingham community events",
  ".NET Foundation member",
] as const;

export const communityOrganizations = [
  {
    name: "UAB Collat School of Business",
    roleName: "Strategic AI Program Advisor",
  },
  {
    name: "The Exceptional Foundation",
    roleName: "Junior Board Member",
  },
] as const;

export type ShowcaseTalk = {
  title: string;
  topic: string;
  abstract: string;
  audience: string;
  level?: string;
  duration?: string;
  format: string;
  themes: readonly string[];
};

/** Talks offered, from the Sessionize profile. Topics are taken from the titles. */
export const showcaseTalks: readonly ShowcaseTalk[] = [
  {
    title: "Building Practical AI Apps and Agents with Microsoft Foundry and .NET",
    topic: "Foundry and .NET",
    abstract:
      "A practical path from playground experiments to production .NET agents. The session tours the Microsoft Foundry workspace, uses Model Router to pick a model, compares Prompt Agents with Hosted Agents built on Microsoft Agent Framework, connects external data and MCP tools with Toolboxes, deploys with Azure Developer CLI, and turns on tracing, content safety filters, and evaluations.",
    audience: ".NET and Microsoft Azure Developers, Cloud Engineers, Tech Leads",
    level: "Beginner to Intermediate",
    duration: "45, 60, or 75 minutes",
    format: "Hands-on walkthrough with live demos and Q&A",
    themes: [
      "Microsoft Foundry",
      "Foundry Agent Service",
      "Microsoft Agent Framework",
      "Microsoft Azure",
      ".NET",
      "Model Context Protocol (MCP)",
      "AI Agents",
      "Cloud Development",
    ],
  },
  {
    title: "Building Agentic Workflows with Claude Code: Subagents, Skills, and Real Team Habits",
    topic: "Agentic workflows",
    abstract:
      "How to move from single prompts to repeatable team workflows. The session covers structuring CLAUDE.md, creating custom subagents in .claude/agents/ such as a read-only code reviewer or test specialist, TDD loops, reusable Agent Skills and hooks, MCP connections to GitHub and databases, and pull request workflows that keep humans in charge of architecture.",
    audience: "Software Developers, Full Stack Engineers, Tech Leads",
    level: "Beginner to Intermediate",
    duration: "45, 60, or 75 minutes",
    format: "Hands-on walkthrough with live demos and Q&A",
    themes: [
      "Claude Code",
      "Anthropic",
      "Agentic Workflows",
      "Custom Subagents",
      "AI Agents",
      "CLAUDE.md",
      "Agent Skills",
      "Model Context Protocol (MCP)",
      "Test Driven Development",
      "Software Engineering",
    ],
  },
  {
    title: "Zero Trust Identity for AI Agents with Entra ID, OIDC, and RBAC",
    topic: "Identity",
    abstract:
      "How to treat autonomous AI agents as first-class non-human principals instead of handing them static API keys. The session covers scoped short-lived OAuth 2.1 token delegation, permission-trimmed RAG retrieval, claim-based RBAC and ABAC checks before tool execution, and auditable human approval gates aligned with OWASP Agentic Security guidance.",
    audience: ".NET and Microsoft Azure Architects, Backend Engineers, Security Engineers, IAM Specialists",
    level: "Intermediate to Advanced",
    duration: "45, 60, or 75 minutes",
    format: "Technical deep dive with C#/.NET patterns and Q&A",
    themes: [
      "Identity and Security",
      "Zero Trust",
      "Microsoft Entra ID",
      "OAuth",
      "OIDC",
      ".NET",
      "Microsoft Azure",
      "AI Governance",
    ],
  },
  {
    title: "Scaling an Agentic SDLC Without Flooding Code Review",
    topic: "Code review",
    abstract:
      "A practical playbook for rolling out an Agentic SDLC without turning pull request queues into rubber-stamp theater. The session covers lightweight Spec Driven Development, packaging reusable Agent Skills into a versioned internal catalog, CI/CD verification gates before human review, a 60-day adoption rubric, and metrics such as lead time, rework rate, and first-pass acceptance.",
    audience: "Engineering Managers, Tech Leads, Senior and Staff Engineers, Directors of Engineering",
    level: "Intermediate to Senior",
    duration: "30, 45, or 60 minutes",
    format: "Practitioner playbook with Q&A",
    themes: [
      "Agentic SDLC",
      "Spec Driven Development",
      "Developer Productivity",
      "AI Assisted Development",
      "Engineering Leadership",
    ],
  },
  {
    title: "Optimizing Entity Framework Core: Faster Queries, Better Performance",
    topic: "Entity Framework Core",
    abstract:
      "Real-world scenarios and Microsoft best practices for identifying EF Core bottlenecks, returning large datasets fast, and optimizing queries and bulk SQL operations without rewriting the codebase.",
    audience: ".NET Developers and Backend Engineers",
    format: "Technical session with Q&A",
    themes: ["Entity Framework Core", ".NET", "Query performance", "Bulk SQL"],
  },
  {
    title: "Building a Model Agnostic Multi Agent Gateway with MCP and A2A",
    topic: "Multi-agent systems",
    abstract:
      "How to operate a hosted, model-agnostic multi-agent gateway in production. The session covers when MCP fits vertical tool access, when A2A fits horizontal delegation, and when a simple CLI or skill is the better choice. It also covers swapping models across Anthropic, OpenAI, and Microsoft Foundry via versioned SDKs, plus RBAC and ABAC checks, delegation depth limits, automated evaluation gates, and circuit breakers.",
    audience: "Software Architects, Staff and Principal Engineers, Engineering Managers, Platform Teams",
    level: "Intermediate to Advanced",
    duration: "45, 60, or 75 minutes",
    format: "Vendor-neutral architecture session with Q&A",
    themes: [
      "Multi Agent Systems",
      "Model Context Protocol (MCP)",
      "Agent2Agent (A2A)",
      "AI Architecture",
      "Microsoft Azure",
      ".NET",
      "AI Governance",
    ],
  },
];

export { SPEAKING_PATH } from "@/lib/site";

export const SPEAKING_TITLE = "Speaking";

export const SPEAKING_DESCRIPTION =
  "Conference talks by Mike Gotfryd on production AI, agent identity, Entity Framework Core, and engineering workflows. Session details, bios, and a speaker kit for organizers.";

export const SPEAKING_OG = {
  url: "/images/speaking/og.png",
  width: 1200,
  height: 630,
  alt: "Speaking. Conference talks by Mike Gotfryd on production AI, identity, and .NET. Birmingham, Alabama.",
} as const;

export const HEADSHOT_PATH = "/images/mike-gotfryd.webp";
