import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { ClosingCta } from "@/components/closing-cta";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import {
  BIRMINGHAM_PATH,
  GITHUB_URL,
  HEYPOCKET_SYNC_PATH,
  LINKEDIN_URL,
  LOCATION,
  OPEN_SOURCE_PATH,
  PRINCIPAL_MARKS,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  SESSIONIZE_URL,
} from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

const profiles = [
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: GITHUB_URL, label: "GitHub" },
  { href: SESSIONIZE_URL, label: "Sessionize" },
] as const;

const sessions = [
  {
    title: "Building Practical AI Apps and Agents with Microsoft Foundry and .NET",
    summary: "A practical path from an AI idea to applications and agents built with Microsoft Foundry and .NET.",
  },
  {
    title: "Zero Trust Identity for AI Agents with Entra ID, OIDC, and RBAC",
    summary: "How to bound what an agent can do with Entra ID, OpenID Connect, and role-based access.",
  },
  {
    title: "Building a Model-Agnostic Multi-Agent Gateway with MCP and A2A",
    summary: "A gateway that stays independent of any one model, using MCP and Agent2Agent.",
  },
  {
    title: "Scaling an Agentic SDLC Without Flooding Code Review",
    summary: "A specification-first workflow that keeps review ahead of AI-written code.",
  },
] as const;

const built = [
  {
    code: "01",
    title: "Enterprise Integration Platforms",
    detail:
      "Modern cloud platforms on Microsoft Azure and .NET, with 30+ enterprise SaaS integrations and federated zero-trust identity.",
  },
  {
    code: "02",
    title: "Governed Multi-Agent AI",
    detail:
      "Production multi-agent architectures, MCP ecosystems, and Agent2Agent gateways, with a person in the approval path.",
  },
  {
    code: "03",
    title: "Agentic SDLC at Scale",
    detail: "Specification-first engineering so teams can use coding agents without flooding code review.",
  },
  {
    code: "04",
    title: "Field and Operations Software",
    detail: "Custom systems for work commercial software does not fit, including the field tools a business actually runs.",
  },
] as const;

const work = [
  {
    title: "A straight recommendation",
    detail: "We say when to buy, when to build, and when to leave a system alone.",
  },
  {
    title: "A fixed first step",
    detail: "You see how we think before you commit to a larger scope.",
  },
  {
    title: "Ownership at the end",
    detail: "You own the code, the documentation, and the accounts.",
  },
] as const;

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mike Gotfryd leads CornerstoneCode. He is an enterprise AI and software engineering leader who turns ambitious technology into reliable, production-grade systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true })} />
      <section className="on-ink relative overflow-hidden bg-ink text-bone">
        <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">About</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] text-balance">
            We build, connect and lead the software a business depends on.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">
            CornerstoneCode is a senior-led software firm in{" "}
            <Link href={BIRMINGHAM_PATH} className="underline decoration-ash underline-offset-4 hover:decoration-amber">
              {LOCATION}
            </Link>
            , working with companies across the country.
          </p>
        </Container>
      </section>

      <section className="bg-stone" aria-labelledby="leads-heading">
        <Container className="py-8 lg:py-12">
          <div className="grid items-start gap-8 border border-line bg-paper p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Image
                src="/images/mike-gotfryd.webp"
                alt="Mike Gotfryd, Founder and Principal of CornerstoneCode."
                width={800}
                height={800}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="aspect-square h-auto w-full border border-line bg-stone object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="kicker">Who leads us</p>
              <h2 id="leads-heading" className="display mt-3 text-[clamp(2.4rem,4.5vw,4.25rem)] text-balance">
                {PRINCIPAL_NAME}
              </h2>
              <p className="mt-3 text-lg">{PRINCIPAL_ROLE}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5">
                {profiles.map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.href}
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {profile.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-base leading-relaxed text-pretty text-body">
                {PRINCIPAL_NAME} is an enterprise AI and software engineering leader who turns ambitious technology into
                reliable, production-grade systems. Over more than 14 years leading engineering teams, he has architected
                modern cloud platforms on Microsoft Azure and .NET, delivered 30+ enterprise SaaS integrations and
                federated zero-trust identity systems, and guided organizations from early AI experiments to production
                multi-agent architectures, Model Context Protocol (MCP) ecosystems, Agent2Agent (A2A) gateways, and
                Agentic SDLC workflows.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {PRINCIPAL_MARKS.map((mark) => (
                  <li key={mark} className="border border-line bg-bone px-3 py-1.5 text-xs font-medium text-copy">
                    {mark}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="speaking-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Speaking</p>
          <h2 id="speaking-heading" className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] text-balance">
            Speaking and technical blueprints
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Conference sessions from the{" "}
            <a
              href={SESSIONIZE_URL}
              className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover"
              rel="noopener noreferrer"
              target="_blank"
            >
              Sessionize profile
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {sessions.map((session, index) => (
              <li key={session.title}>
                <a
                  href={SESSIONIZE_URL}
                  className="card-rule group flex h-full flex-col border border-line bg-paper p-5 transition-colors hover:border-bronze"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-lg font-medium leading-snug tracking-tight text-balance group-hover:text-bronze">
                    {session.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{session.summary}</p>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="built-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="built-heading" className="display max-w-3xl text-[clamp(2rem,4vw,3.25rem)] text-balance">
            What our founder has built
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {built.map((item) => (
              <li key={item.code} className="card-rule border border-line bg-paper p-5">
                <p className="kicker">{item.code}</p>
                <h3 className="mt-3 text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="work-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="work-heading" className="display max-w-3xl text-[clamp(2rem,4vw,3.25rem)]">
            How we work
          </h2>
          <ul className="mt-6 grid gap-3 lg:grid-cols-3">
            {work.map((item, index) => (
              <li key={item.title} className="card-rule border border-line bg-paper p-5">
                <p className="kicker">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="do-heading">
        <Container className="grid gap-3 py-10 sm:grid-cols-2 lg:py-14">
          <div className="card-rule border border-line bg-paper p-5">
            <h2 id="do-heading" className="text-lg font-medium tracking-tight">
              What we do
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              We build custom software, connect the systems you already use, modernize applications that have aged,
              provide fractional technical leadership, and bring in AI where it is worth it, with limits.
            </p>
          </div>
          <div className="card-rule border border-line bg-paper p-5">
            <h2 className="text-lg font-medium tracking-tight">Open source</h2>
            <p className="mt-3 text-sm leading-relaxed text-body">
              The{" "}
              <Link href={OPEN_SOURCE_PATH} className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover">
                open-source sector
              </Link>{" "}
              is where we maintain MIT-licensed developer tools in public.{" "}
              <Link href={HEYPOCKET_SYNC_PATH} className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover">
                HeyPocket Sync
              </Link>{" "}
              writes HeyPocket summaries, action items, and transcripts into local Markdown notes.
            </p>
          </div>
        </Container>
      </section>

      <ClosingCta title="If you're weighing a project, we're glad to talk it through." />
    </>
  );
}
