export const AI_TITLE = "AI Agents in Production | Birmingham, AL & Remote | CornerstoneCode";

export const AI_META_DESCRIPTION =
  "Assistants and agents wired into the systems you already run, with a person on every change that matters, and a log of all of it. Start an agent pilot.";

export const AI_H1 = "Agents that do the work. Inside the lines you draw.";

export const AI_SUB =
  "Assistants and agents wired into the systems you already run, with a person on every change that matters, and a log of all of it.";

export const AI_CTA = "Start an agent pilot";

export const AI_KICKER = "05 / AI · Agents in production";

export const AI_DEFINITION = AI_SUB;

export const AI_LLMS =
  "Assistants and agents wired into the systems a company already runs, with a person on every change that matters, an evaluation set, an approval rule, an audit log, and a cost limit. Strategy and readiness when the first step is a plan.";

export const AI_VISUAL_TEXT =
  "An agent run on the returns desk, run 7f3a, beside credit memo CM-2291. At 09:41:02 an email from Harbor Supply says 6 units were damaged on SO-048213. The run reads erp.orders.get for that order, wms.shipments.find, and policy/returns.md section 4.2 for damage in transit. It drafts a credit memo for 6 of CH-3300 at $24.80, then stops: writes to the ERP require a person. Model calls 4, tokens 11.2k, cost $0.031. The memo total is $148.80 and is stamped Approved, D. Ruiz, 09:44. The agent proposed crediting 6 units and filing a carrier claim. The person approved as proposed. The audit log records the proposal at 09:41:07, the approval at 09:44:12, and the ERP write. Footer: evaluation set, returns, 212 cases; last change passed; daily limit $5k.";

export const traceSteps = [
  { time: "09:41:02", kind: "trigger", text: "Email from Harbor Supply: 6 units damaged on SO-048213", tone: "plain" },
  { time: "09:41:03", kind: "read", text: "erp.orders.get(SO-048213)", tone: "plain" },
  { time: "09:41:03", kind: "read", text: "wms.shipments.find(order=SO-048213)", tone: "plain" },
  { time: "09:41:04", kind: "read", text: "policy/returns.md § 4.2 damaged in transit", tone: "plain" },
  {
    time: "09:41:06",
    kind: "reason",
    text: "Damage photo matches line 40. Carrier claim eligible. Credit, not replacement, per customer note.",
    tone: "reason",
  },
  { time: "09:41:07", kind: "draft", text: "Credit memo for 6 × CH-3300 at $24.80", tone: "draft" },
  { time: "09:41:07", kind: "limit", text: "Writes to ERP require a person. Stop.", tone: "limit" },
] as const;

export const auditLines = [
  "09:41:07  agent    proposed CM-2291  run 7f3a",
  "09:44:12  d.ruiz   approved CM-2291",
  "09:44:12  erp      wrote CM-2291  ok",
] as const;
