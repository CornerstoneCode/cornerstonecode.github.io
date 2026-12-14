import Link from "next/link";
import Image from "next/image";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { BriefLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { PlumbLine } from "@/components/plumb-line";
import { SoftName } from "@/components/soft-name";
import { homeJsonLd } from "@/lib/json-ld";
import { clips } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { openSourceProjects } from "@/lib/open-source";
import {
  HERO_HEADLINE,
  HERO_SUBHEAD,
  HERO_SUBLINE,
  LOCATION,
  OPEN_SOURCE_PATH,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  SESSIONIZE_URL,
  SITE_DESCRIPTION,
} from "@/lib/site";

const proof = [
  ["Conference speaker", "AI agents, MCP, .NET"],
  ["Three MIT-licensed", "open-source projects"],
  [".NET Foundation", "member"],
  ["Strategic AI advisory", "board member"],
] as const;

const ways = [
  {
    code: "01",
    title: "Build",
    body: "Internal tools, portals, and applications, with the APIs behind them. AI assistants and agents, with limits and a person approving what matters.",
    links: [
      { href: "/build", label: "Custom software" },
      { href: "/ai", label: "Production AI" },
    ],
  },
  {
    code: "02",
    title: "Connect and modernize",
    body: "SaaS, ERP, and custom systems that share one record. Aging applications moved forward without stopping the business.",
    links: [
      { href: "/connect", label: "System integration" },
      { href: "/modernize", label: "Legacy modernization" },
    ],
  },
  {
    code: "03",
    title: "Lead",
    body: "Fractional CTO, architecture reviews, roadmaps, and standards for teams that write code with AI agents.",
    links: [{ href: "/lead", label: "Fractional CTO" }],
  },
] as const;

const projectLines: Record<string, { kicker: string; line: string }> = {
  "/open-source/heypocket-sync": {
    kicker: "Obsidian community plugin · TypeScript · MIT",
    line: "Voice recorder summaries and transcripts as local Markdown notes.",
  },
  "/open-source/efcore-sqlite-concurrency": {
    kicker: "NuGet package · C# / .NET · MIT",
    line: "A SQLite write queue and retry for Entity Framework Core.",
  },
  "/open-source/deployslim": {
    kicker: "GitHub Action · Python · MIT",
    line: "Pre-compresses static web assets with Brotli and Gzip.",
  },
};

const sessions = [
  "Building Practical AI Apps and Agents with Microsoft Foundry and .NET",
  "Building Agentic Workflows with Claude Code: Subagents, Skills, and Real Team Habits",
  "Zero Trust Identity for AI Agents with Entra ID, OIDC, and RBAC",
  "Scaling an Agentic SDLC Without Flooding Code Review",
  "Optimizing Entity Framework Core: Faster Queries, Better Performance",
  "Building a Model Agnostic Multi Agent Gateway with MCP and A2A",
] as const;

const steps = [
  {
    title: "Free 30-minute call",
    detail: "Bring the systems, the application, or the decision. If we are not the right fit, you hear that on the call.",
  },
  {
    title: "Fixed-fee assessment",
    detail: "A named first step with a written outcome. The fee is credited if you continue within 60 days.",
  },
  {
    title: "Fixed-scope build",
    detail: "You approve the scope and the price before that work starts.",
  },
  {
    title: "Run",
    detail: "A monthly retainer for hosting and maintenance, or for a managed integration.",
  },
] as const;

const founderPoints = [
  "Mike leads every engagement and is accountable for it.",
  "The person who designs the system is the person who builds it.",
  "If the work does not make sense, we say so, and you keep the scoping notes.",
] as const;

export const metadata = pageMetadata({
  title: HERO_SUBHEAD,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <PlumbLine />

      <section id="hero" className="on-ink relative h-svh min-h-[640px] overflow-x-clip text-bone" aria-labelledby="hero-heading">
        <MediaLoop clip={clips.hero} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="grid min-w-0 items-end gap-y-8 pb-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-20">
            <div className="min-w-0 lg:col-span-7">
              <h1 id="hero-heading" className="display rise max-w-full text-balance text-[clamp(2.35rem,10.5vw,5.25rem)]">
                {HERO_HEADLINE}
              </h1>
              <p className="rise rise-late mt-4 max-w-full text-pretty text-[clamp(1.15rem,1.45vw,1.7rem)] leading-snug text-bone lg:mt-5 lg:max-w-[32ch]">
                {HERO_SUBHEAD}
              </p>
            </div>
            <div className="min-w-0 w-full lg:col-span-4 lg:col-start-9 lg:max-w-sm lg:pb-1">
              <p className="rise rise-late max-w-full text-base leading-relaxed text-pretty text-mist">{HERO_SUBLINE}</p>
              <p className="kicker kicker-quiet mt-4 max-w-full text-pretty">{LOCATION} · Nationwide and remote</p>
              <BriefLink className="mt-6" label="Start a conversation" />
              <div className="mt-3">
                <TextLink href={OPEN_SOURCE_PATH} tone="light">
                  See open source
                </TextLink>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section id="proof" aria-label="Proof" className="on-ink border-y border-ink-line bg-raised text-bone">
        <Container className="grid grid-cols-2 py-5 lg:grid-cols-4">
          {proof.map(([title, detail], index) => (
            <div
              key={title}
              className={`px-4 py-3 sm:px-5 ${index % 2 === 1 ? "border-l border-ink-line" : ""} ${index > 1 ? "border-t border-ink-line lg:border-t-0" : ""} ${index > 0 ? "lg:border-l lg:border-ink-line" : ""}`}
            >
              <p className="text-base font-medium leading-snug text-bone">{title}</p>
              <p className="mt-1 text-sm leading-snug text-mist">{detail}</p>
            </div>
          ))}
        </Container>
      </section>

      <section id="ways" aria-labelledby="ways-heading" className="bg-bone">
        <Container className="py-12 lg:py-20">
          <p className="kicker">What we do</p>
          <h2 id="ways-heading" className="display mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            Three ways we work with you.
          </h2>
          <ol className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {ways.map((way) => (
              <li key={way.code} className="border-t-2 border-bronze pt-6">
                <p className="display text-[clamp(4.5rem,10vw,9rem)] leading-none text-bronze/35" aria-hidden="true">
                  {way.code}
                </p>
                <h3 className="mt-2 text-[clamp(1.5rem,2vw,2rem)] font-medium tracking-tight">{way.title}</h3>
                <p className="mt-4 max-w-[36ch] text-base leading-relaxed text-pretty text-body">{way.body}</p>
                <ul className="mt-5 space-y-1">
                  {way.links.map((item) => (
                    <li key={item.href}>
                      <TextLink href={item.href}>{item.label}</TextLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="inspect" aria-labelledby="inspect-heading" className="on-ink bg-ink text-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker">Proof</p>
          <h2 id="inspect-heading" className="display mt-4 max-w-5xl text-[clamp(2.5rem,5.5vw,6rem)] text-balance">
            We publish what we build and teach what we know.
          </h2>
          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <ol className="border-t border-ink-line lg:col-span-7">
              {openSourceProjects.map((project) => {
                const meta = projectLines[project.path];
                return (
                  <li key={project.path} className="border-b border-ink-line py-6">
                    <h3 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.05] tracking-tight text-balance break-words">
                      <Link href={project.path} className="underline decoration-transparent underline-offset-8 hover:decoration-amber">
                        <SoftName name={project.name} />
                      </Link>
                    </h3>
                    <p className="kicker mt-3">{meta?.kicker}</p>
                    <p className="mt-2 max-w-[48ch] text-base leading-relaxed text-mist">{meta?.line}</p>
                  </li>
                );
              })}
            </ol>
            <div className="lg:col-span-5">
              <p className="kicker">Speaking</p>
              <ol className="mt-4 border-t border-ink-line">
                {sessions.map((title, index) => (
                  <li key={title} className="border-b border-ink-line py-3">
                    <a
                      href={SESSIONIZE_URL}
                      className="grid grid-cols-[2.5rem_1fr] gap-2 text-base leading-snug text-bone underline decoration-transparent underline-offset-4 hover:decoration-amber"
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span className="kicker pt-1" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>
                        {title}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <p className="mt-10 border-t border-ink-line pt-6 text-sm leading-relaxed text-mist">
            UAB Computer Science alumnus. .NET Foundation member. Strategic AI advisory board member. NuGet package author.
            Obsidian community plugin developer.
          </p>
        </Container>
      </section>

      <section id="founder" aria-labelledby="founder-heading" className="bg-stone">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
          <div className="lg:col-span-5">
            <Image
              src="/images/mike-gotfryd.webp"
              alt="Mike Gotfryd, Founder and Principal of CornerstoneCode."
              width={800}
              height={800}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-square h-auto w-full border border-line object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="kicker">Who leads</p>
            <h2 id="founder-heading" className="display mt-4 text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
              Led by {PRINCIPAL_NAME}
            </h2>
            <p className="mt-3 text-lg text-bronze">{PRINCIPAL_ROLE}</p>
            <ul className="mt-8 max-w-xl space-y-4">
              {founderPoints.map((point) => (
                <li key={point} className="border-l-2 border-bronze pl-4 text-base leading-relaxed text-pretty text-copy">
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TextLink href="/about">About</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="how-we-work" aria-labelledby="work-heading" className="on-ink scroll-mt-24 bg-ink-card text-bone">
        <Container className="py-12 lg:py-20">
          <p className="kicker">How we work</p>
          <h2 id="work-heading" className="display mt-4 max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            From first call to a running system.
          </h2>
          <ol className="relative mt-12 grid gap-8 lg:grid-cols-4">
            <li aria-hidden="true" className="pointer-events-none absolute left-[6%] right-[6%] top-3 hidden h-0.5 bg-amber lg:block" />
            {steps.map((step, index) => (
              <li key={step.title} className="relative">
                <span className="relative z-10 block size-2.5 rounded-full bg-amber" aria-hidden="true" />
                <p className="kicker mt-4">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-medium tracking-tight">{step.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-mist">{step.detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TextLink href="/services#first-steps" tone="light">
              See the named first steps
            </TextLink>
          </div>
        </Container>
      </section>

      <section id="close" aria-labelledby="close-heading" className="bg-bone">
        <Container className="py-12 lg:py-20">
          <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            If you are weighing a project, we are glad to talk it through.
          </h2>
          <p className="mt-5 max-w-[62ch] text-[clamp(1.125rem,1.4vw,1.375rem)] leading-relaxed text-pretty text-body">
            Tell us what you are working on. If we are not the right fit, we will say so.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <BriefLink tone="bronze" label="Start a conversation" />
            <p className="text-base text-body">
              or write to{" "}
              <ObfuscatedEmail className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze" />
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
