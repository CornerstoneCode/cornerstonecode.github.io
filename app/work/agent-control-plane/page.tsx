import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { AgentPair, AgentShot } from "@/components/agent-shot";
import { pageJsonLd } from "@/lib/json-ld";
import {
  AGENT_CONTROL_PLANE_LEAD,
  AGENT_CONTROL_PLANE_NAME,
  AGENT_CONTROL_PLANE_PATH,
  AGENT_CONTROL_PLANE_SUMMARY,
  AGENT_CONTROL_PLANE_TITLE,
  AGENT_EXAMPLE_DATA_CAPTION,
  AGENT_OG,
} from "@/lib/agent-control-plane";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Selected work", path: "/#selected-work" },
  { name: AGENT_CONTROL_PLANE_TITLE, path: AGENT_CONTROL_PLANE_PATH },
];

const sectionHeading = "text-2xl font-medium tracking-tight text-balance sm:text-3xl";

export const metadata = pageMetadata({
  title: AGENT_CONTROL_PLANE_NAME,
  description: `${AGENT_CONTROL_PLANE_SUMMARY} ${AGENT_CONTROL_PLANE_LEAD}`,
  path: AGENT_CONTROL_PLANE_PATH,
  image: AGENT_OG,
});

export default function AgentControlPlanePage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          crumbs,
          firm: true,
          extra: [
            {
              "@type": "CreativeWork",
              "@id": absoluteUrl(`${AGENT_CONTROL_PLANE_PATH}#work`),
              name: AGENT_CONTROL_PLANE_NAME,
              description: `${AGENT_CONTROL_PLANE_SUMMARY} ${AGENT_CONTROL_PLANE_LEAD}`,
              url: absoluteUrl(AGENT_CONTROL_PLANE_PATH),
              image: absoluteUrl(AGENT_OG.url),
              author: { "@id": absoluteUrl("/#principal") },
            },
          ],
        })}
      />
      <section className="on-ink bg-ink text-bone">
        <Container wide className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Selected work</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-balance">{AGENT_CONTROL_PLANE_TITLE}</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-mist">Agent Management Platform</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{AGENT_CONTROL_PLANE_SUMMARY}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{AGENT_CONTROL_PLANE_LEAD}</p>
          <div className="mt-10">
            <AgentShot id="hero" priority sizes="(min-width: 1280px) 1216px, 100vw" />
            <p className="mt-3 text-sm leading-relaxed text-mist">{AGENT_EXAMPLE_DATA_CAPTION}</p>
          </div>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="editor-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="editor-heading" className={sectionHeading}>
            Agent editor and live approval
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Agentry is the editor. The composition canvas shows agents, tools and permissions, knowledge and credentials,
            evaluation and guardrails, and team delegation. The Co-pilot proposes a change, and a person accepts or
            rejects it. A live session can pause on the same canvas when a tool needs approval.
          </p>
          <figure className="mt-8">
            <AgentShot id="approval-pause" sizes="(min-width: 1024px) 64rem, 100vw" />
            <figcaption className="mt-4 text-sm leading-relaxed text-body">
              Live session replay paused for human approval on stripe.create_refund. {AGENT_EXAMPLE_DATA_CAPTION}
            </figcaption>
          </figure>
          <div className="mt-10">
            <AgentShot id="composition" sizes="(min-width: 1024px) 64rem, 100vw" />
            <p className="mt-3 text-sm leading-relaxed text-body">
              Support Triage composition canvas, with the engine groups a builder edits. {AGENT_EXAMPLE_DATA_CAPTION}
            </p>
          </div>
          <div className="mt-10 grid items-start gap-6 lg:grid-cols-2">
            <div>
              <AgentShot id="proposal" sizes="(min-width: 1024px) 32rem, 100vw" />
              <p className="mt-3 text-sm leading-relaxed text-body">
                Co-pilot proposal on Guardrails and budget. {AGENT_EXAMPLE_DATA_CAPTION}
              </p>
            </div>
            <div>
              <AgentShot id="why-session" sizes="(min-width: 1024px) 32rem, 100vw" />
              <p className="mt-3 text-sm leading-relaxed text-body">
                Co-pilot explaining why a session stopped for approval. {AGENT_EXAMPLE_DATA_CAPTION}
              </p>
            </div>
          </div>
          <div className="mt-10">
            <AgentShot id="grader" sizes="(min-width: 1024px) 64rem, 100vw" />
            <p className="mt-3 text-sm leading-relaxed text-body">
              Finished session replay, with outcome checks on the canvas. {AGENT_EXAMPLE_DATA_CAPTION}
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="fleet-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="fleet-heading" className={sectionHeading}>
            Fleet overview and config-sync
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            The overview is the operator home. It shows sessions, spend, outcomes, and the items that need a person: a
            drifted agent, a failed sync, and tool calls waiting for approval. Each agent carries a config badge. Synced
            means the runtime hash matches the published version. Drift means the repo file no longer matches. Sync failed
            names the job and the reason.
          </p>
          <figure className="mt-8">
            <AgentShot id="dashboard" sizes="(min-width: 1024px) 64rem, 100vw" />
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <AgentShot id="attention" sizes="(min-width: 1024px) 26rem, 100vw" />
                <p className="mt-3 text-sm leading-relaxed text-body">Needs attention, with drift, a failed sync, and waiting approvals.</p>
              </div>
              <div className="lg:col-span-7">
                <AgentShot id="drift" sizes="(min-width: 1024px) 40rem, 100vw" />
                <p className="mt-3 text-sm leading-relaxed text-body">
                  A hand edit in the repo shows as drift. I can import the repo file as a new version, or open a pull
                  request that restores the published version.
                </p>
              </div>
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-body">Fleet overview. {AGENT_EXAMPLE_DATA_CAPTION}</figcaption>
          </figure>
          <div className="mt-10">
            <AgentShot id="agents" sizes="(min-width: 1024px) 64rem, 100vw" />
            <p className="mt-3 text-sm leading-relaxed text-body">
              Agents list, with repo or solution, version, and config state. {AGENT_EXAMPLE_DATA_CAPTION}
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="approvals-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="approvals-heading" className={sectionHeading}>
            Human-in-the-loop approvals
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            When an agent hits a tool set to Ask, the session pauses. The inbox shows the rationale, the arguments, and
            the cost so far. An approver can approve, deny with a note, or edit the arguments. Always allow writes a draft
            policy change. It does not silently edit the published version. The decision is audited on the session
            timeline.
          </p>
          <AgentPair
            frame="approvals"
            callout="approval"
            calloutCaption="The session stays paused until the tool call is approved or denied."
            caption={`Approvals inbox. ${AGENT_EXAMPLE_DATA_CAPTION}`}
          />
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="sessions-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="sessions-heading" className={sectionHeading}>
            Session traces
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            A session opens as a timeline. Each tool event shows allow, ask, or deny, and the reason. Threads, outcome
            checks, and cost sit beside the trace, so a failed run points back to the config that caused it.
          </p>
          <figure className="mt-8">
            <AgentShot id="sessions" sizes="(min-width: 1024px) 64rem, 100vw" />
            <figcaption className="mt-4 text-sm leading-relaxed text-body">Sessions and runs. {AGENT_EXAMPLE_DATA_CAPTION}</figcaption>
          </figure>
          <div className="mt-10">
            <AgentPair
              frame="session"
              callout="cost"
              calloutCaption="Cost by thread, searches, and runtime, next to the live trace."
              caption={`Session detail. ${AGENT_EXAMPLE_DATA_CAPTION}`}
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="builder-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="builder-heading" className={sectionHeading}>
            Agent builder
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Building an agent is eight steps: identity, tools, skills, orchestration, environment, memory and credentials,
            guardrails, then review. The summary rail updates as the draft changes. A test run uses the unsaved draft.
            Publish writes a version and opens a pull request with the config artifact.
          </p>
          <figure className="mt-8">
            <AgentShot id="wizard-1" sizes="(min-width: 1024px) 64rem, 100vw" />
            <div className="mt-6 max-w-md">
              <AgentShot id="summary" sizes="(min-width: 1024px) 22rem, 100vw" />
              <p className="mt-3 text-sm leading-relaxed text-body">The summary rail, with tools, skills, budget, and warnings.</p>
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-body">
              Step 1, Identity and Purpose. {AGENT_EXAMPLE_DATA_CAPTION}
            </figcaption>
          </figure>
          <div className="mt-10">
            <AgentPair
              frame="wizard-4"
              callout="delegation"
              calloutCaption="Delegation stays blocked while a roster agent is unpublished."
              caption={`Step 4, Multiagent and Orchestration. ${AGENT_EXAMPLE_DATA_CAPTION}`}
            />
          </div>
          <div className="mt-10">
            <AgentPair
              frame="wizard-8"
              callout="publish"
              calloutCaption="Review shows the config artifact diff before publish opens a pull request."
              caption={`Step 8, Review and Publish. ${AGENT_EXAMPLE_DATA_CAPTION}`}
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="governance-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="governance-heading" className={sectionHeading}>
            Governance
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            MCP servers and skills are scoped. A global item can be limited to selected repos. A repo item replaces a
            same-named global item only inside that repo. Agents can tighten a resource policy. They cannot loosen it.
            Deployments hold the cron schedules. Access control holds the roles and the audit log.
          </p>
          <AgentPair
            frame="mcp"
            callout="scope"
            calloutCaption="A repo MCP server can override the global server inside that repo only."
            caption={`MCP servers. ${AGENT_EXAMPLE_DATA_CAPTION}`}
          />
          <div className="mt-10">
            <AgentPair
              frame="skills"
              callout="skill"
              calloutCaption="A repo skill overrides the global skill. An explicit pin can keep the global version."
              caption={`Skills. ${AGENT_EXAMPLE_DATA_CAPTION}`}
            />
          </div>
          <div className="mt-10">
            <AgentPair
              frame="deployments"
              callout="schedule"
              calloutCaption="The day timeline shows paused, running, and completed schedules."
              caption={`Deployments. ${AGENT_EXAMPLE_DATA_CAPTION}`}
            />
          </div>
          <div className="mt-10">
            <AgentPair
              frame="access"
              callout="roles"
              calloutCaption="Roles name what each person can do, and whether the grant is global or per repo."
              caption={`Access control. ${AGENT_EXAMPLE_DATA_CAPTION}`}
            />
          </div>
          <p className="mt-8">
            <Link href="/#selected-work" className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze">
              Back to selected work
            </Link>
          </p>
          <div className="mt-1">
            <TextLink href="/#projects">Open source</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
