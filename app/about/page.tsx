import { Breadcrumb } from "@/components/breadcrumb";
import { PracticeValue } from "@/components/practice-value";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { pageJsonLd } from "@/lib/json-ld";
import { clips } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { BIRMINGHAM_PATH, HEYPOCKET_SYNC_PATH, LOCATION, PRINCIPAL_NAME, SITE_NAME, SUPPORT_NOTE } from "@/lib/site";
import Link from "next/link";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export const metadata = pageMetadata({
  title: "About Mike Gotfryd",
  description:
    "CornerstoneCode is Mike Gotfryd’s founder-led software practice in Birmingham, Alabama. He designs the system and he builds it. Clients nationwide and remote.",
  path: "/about",
});

const facts = [
  ["Principal", PRINCIPAL_NAME],
  ["Role", "Senior engineer and engineering leader"],
  ["Location", LOCATION],
  ["Degree", "B.S. Computer Science, University of Alabama at Birmingham"],
  ["Credentials", "Certified ScrumMaster (CSM). Professional Certificate in Applied Leadership, Brent Consulting."],
  ["How the work runs", "The person who designs it builds it"],
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs })} />
      <section className="on-ink relative flex min-h-[68svh] items-end text-bone">
        <MediaLoop clip={clips.about} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/75 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <Container className="relative pb-12 pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/70">About</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)]">A founder-led practice in {LOCATION}</h1>
        </Container>
      </section>
      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
          <div className="col-span-12 max-w-xl space-y-5 text-lg leading-relaxed text-body lg:col-span-7">
            <p>
              {SITE_NAME} is the practice of {PRINCIPAL_NAME}, based in {LOCATION}. He is a senior engineer and an engineering leader. Clients are in the Birmingham metro, nationwide, and remote.
            </p>
            <p>
              He designs the system and he builds it. Engagements are not handed to a junior bench. A first step is a fixed fee with a written scope. The build or integration that follows is fixed-scope too. If the work does not make sense, he says so, and you keep the scoping notes.
            </p>
            <p>
              The practice has five parts. Build is custom software for web, desktop, and mobile, including internal tools and the interface. Connect joins the SaaS a company already pays for, with APIs and MCP servers where an agent needs a boundary. Modernize rebuilds or replaces an aging application, then hosts and maintains it. Lead is fractional CTO work, architecture, roadmaps, and a governed way for a team to use AI coding agents. AI is assistants, applied models, and agents that take a real action, or the advice to wait.
            </p>
            <p>{SUPPORT_NOTE}</p>
            <p>
              <Link href={BIRMINGHAM_PATH} className="font-semibold text-ink underline decoration-stone underline-offset-4 hover:decoration-amber">
                How the practice works in Birmingham
              </Link>
            </p>
            <p>
              We also publish open source.{" "}
              <Link href={HEYPOCKET_SYNC_PATH} className="font-semibold text-ink underline decoration-stone underline-offset-4 hover:decoration-amber">
                HeyPocket Sync
              </Link>{" "}
              is a free Obsidian community plugin that writes HeyPocket voice recorder summaries, action items, transcripts, People and Topics hubs, Bases views, and Canvas into local Markdown notes.
            </p>
            <BriefLink />
          </div>
          <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
            <dl className="border-t border-stone">
              {facts.map(([term, detail]) => (
                <div key={term} className="border-b border-stone py-4">
                  <dt className="kicker text-body">{term}</dt>
                  <dd className="mt-2 text-base text-ink">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Container>
      </section>
      <PracticeValue tone="ink" />
    </>
  );
}
