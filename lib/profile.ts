/** Lead line from Mike's Sessionize bio. No employer names. */
export const showcaseLead =
  "Mike Gotfryd is a software engineering leader who turns complex business challenges into reliable, scalable enterprise systems.";

export const showcaseBackground =
  "I have led software engineering teams across enterprise applications, cloud modernization, federated identity, and more than 30 SaaS integrations. I partner with senior and executive leaders to move AI from early GenAI pilots into governed production platforms, multi-agent architectures, and AI-assisted engineering workflows. I publish my open source work as CornerstoneCode on GitHub.";

export const showcaseCommunity =
  "I am a Strategic AI Program Advisor for the UAB Collat School of Business and a Junior Board Member for The Exceptional Foundation. I mentor developers into senior and leadership roles, I take part in Birmingham community events, and I am a .NET Foundation member.";

export const showcaseStage =
  "On stage I work at the intersection of people, business, and engineering. I share practical blueprints for building custom enterprise software, untangling legacy integrations, and deploying production AI that makes organizations run better.";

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

/** Talks offered, from the Sessionize profile. Topics are taken from the titles. */
export const showcaseTalks = [
  { title: "Building Practical AI Apps and Agents with Microsoft Foundry and .NET", topic: "Foundry and .NET" },
  { title: "Building Agentic Workflows with Claude Code: Subagents, Skills, and Real Team Habits", topic: "Agentic workflows" },
  { title: "Zero Trust Identity for AI Agents with Entra ID, OIDC, and RBAC", topic: "Identity" },
  { title: "Scaling an Agentic SDLC Without Flooding Code Review", topic: "Code review" },
  { title: "Optimizing Entity Framework Core: Faster Queries, Better Performance", topic: "Entity Framework Core" },
  { title: "Building a Model Agnostic Multi Agent Gateway with MCP and A2A", topic: "Multi-agent systems" },
] as const;
