import shotFiles from "@/lib/agent-shots.generated.json";

export const AGENT_CONTROL_PLANE_PATH = "/work/agent-control-plane";

export const AGENT_CONTROL_PLANE_TITLE = "Keel";

export const AGENT_CONTROL_PLANE_NAME = "Keel (Agent Management Platform)";

export const AGENT_CONTROL_PLANE_SUMMARY =
  "I designed Keel, an interactive prototype of an agent management platform. It is a design prototype with static example data and no backend.";

export const AGENT_CONTROL_PLANE_LEAD =
  "The screens walk through a fleet overview, Git config-sync with drift detection, human-in-the-loop tool approvals, live session traces, a guided eight-step agent builder, and governance for MCP servers, skills, deployments, and access. The workspace is the fictional Northwind Build.";

export const AGENT_CONTROL_PLANE_BAND =
  "An interactive design prototype of an agent management platform. Static example data, and no backend.";

export const AGENT_CONTROL_PLANE_HOME_LEAD =
  "I designed Keel to show how I think about an enterprise agent control plane: a fleet overview, Git config-sync, human approvals, session traces, and scoped tools.";

export const AGENT_EXAMPLE_DATA_CAPTION = "Design prototype. Figures shown are example data.";

export const AGENT_OG = {
  url: "/images/agent-control-plane/og.png",
  width: 1200,
  height: 630,
  alt: "Keel, Agent Management Platform, selected work by Mike Gotfryd. Browser windows show the fleet overview, agents, and approvals. Design prototype. Figures shown are example data.",
} as const;

type ShotFile = {
  width: number;
  height: number;
  widths: number[];
};

const files = shotFiles as Record<string, ShotFile>;

const example = "Design prototype. Figures shown are example data.";

export const agentShots = {
  hero: {
    alt: `Layered browser windows of Keel. The fleet overview is in front, with the agents list and the approvals inbox behind it. ${example}`,
    ...files.hero,
  },
  dashboard: {
    alt: `Keel fleet overview in a browser window: session counts, a sessions chart, a needs attention list, and agents with sync badges. ${example}`,
    ...files.dashboard,
  },
  agents: {
    alt: `Keel agents list in a browser window, with a drift diff for RFI Responder and sync badges on each agent. ${example}`,
    ...files.agents,
  },
  approvals: {
    alt: `Keel approvals inbox in a browser window. A paused tool call shows the agent rationale, arguments, and Approve and Deny actions. ${example}`,
    ...files.approvals,
  },
  session: {
    alt: `Keel session detail in a browser window, with a timeline, thread list, outcome checks, and a cost breakdown. ${example}`,
    ...files.session,
  },
  sessions: {
    alt: `Keel sessions list in a browser window, with status, outcome, cost, and duration for each run. ${example}`,
    ...files.sessions,
  },
  "wizard-1": {
    alt: `Keel agent builder, step 1 of 8, Identity and Purpose, with a live summary rail. ${example}`,
    ...files["wizard-1"],
  },
  "wizard-4": {
    alt: `Keel agent builder, step 4 of 8, Multiagent and Orchestration, with an agent roster and a delegation diagram. ${example}`,
    ...files["wizard-4"],
  },
  "wizard-8": {
    alt: `Keel agent builder, step 8 of 8, Review and Publish, with a config diff and a publish action that opens a pull request. ${example}`,
    ...files["wizard-8"],
  },
  mcp: {
    alt: `Keel MCP servers list in a browser window, with Global and Repo scope chips and a repo override of a global server. ${example}`,
    ...files.mcp,
  },
  skills: {
    alt: `Keel skills list in a browser window, with scope chips and a repo skill that overrides a global skill. ${example}`,
    ...files.skills,
  },
  deployments: {
    alt: `Keel deployments in a browser window, with cron schedules and a timeline of runs for the day. ${example}`,
    ...files.deployments,
  },
  access: {
    alt: `Keel access control in a browser window, with roles, scopes, and an audit log. ${example}`,
    ...files.access,
  },
  attention: {
    alt: `Close view of the Needs attention list: a drifted agent, a failed sync, and tool calls waiting for approval. ${example}`,
    ...files.attention,
  },
  drift: {
    alt: `Close view of a drift diff. The platform version sits beside the repo config, with Revert and Import actions. ${example}`,
    ...files.drift,
  },
  approval: {
    alt: `Close view of a paused tool approval. The session stays paused until the call is approved or denied. ${example}`,
    ...files.approval,
  },
  cost: {
    alt: `Close view of a session cost breakdown by thread, searches, and runtime. ${example}`,
    ...files.cost,
  },
  summary: {
    alt: `Close view of the agent builder summary rail, with tools, skills, network, budget, and warnings. ${example}`,
    ...files.summary,
  },
  publish: {
    alt: `Close view of the config artifact diff on Review and Publish. ${example}`,
    ...files.publish,
  },
  delegation: {
    alt: `Close view of the delegation diagram, with a primary agent, a subagent, and an unpublished warning. ${example}`,
    ...files.delegation,
  },
  scope: {
    alt: `Close view of a repo MCP server that overrides a global server inside that repo. ${example}`,
    ...files.scope,
  },
  skill: {
    alt: `Close view of a repo skill that overrides a global skill, with a note that a pin can keep the global version. ${example}`,
    ...files.skill,
  },
  schedule: {
    alt: `Close view of the deployments timeline for one day, with paused, running, and completed schedules. ${example}`,
    ...files.schedule,
  },
  roles: {
    alt: `Close view of workspace roles: Admin, Builder, Repo maintainer, Operator, Approver, and Viewer. ${example}`,
    ...files.roles,
  },
} as const;

export type AgentShotId = keyof typeof agentShots;
