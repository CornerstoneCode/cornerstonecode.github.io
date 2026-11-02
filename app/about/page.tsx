import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { pageJsonLd } from "@/lib/json-ld";
import { clips } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { LOCATION, PRINCIPAL_NAME, SITE_NAME, SUPPORT_NOTE } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export const metadata = pageMetadata({
  title: "About CornerstoneCode",
  description:
    "About CornerstoneCode, Mike Gotfryd’s consultancy in Birmingham, Alabama. Software, integration, modernization, and AI strategy. Nationwide and remote.",
  path: "/about",
});

const facts = [
  ["Principal", PRINCIPAL_NAME],
  ["Role", "Principal architect and engineering leader"],
  ["Location", LOCATION],
  ["Experience", "Enterprise AI agent platforms, MCP, .NET and Azure integrations"],
  ["Pillars", "Build, Connect, Modernize, Lead"],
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
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)]">Software consultancy in {LOCATION}</h1>
        </Container>
      </section>
      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
          <div className="col-span-12 max-w-xl space-y-5 text-lg leading-relaxed text-body lg:col-span-7">
            <p>
              {SITE_NAME} is {PRINCIPAL_NAME}&apos;s practice in {LOCATION}, serving clients nationwide and remote. He is a principal architect. The experience behind the work is enterprise AI agent platforms, the Model Context Protocol, and .NET and Azure integrations.
            </p>
            <p>
              Four pillars cover the engagements: Build, Connect, Modernize, and Lead. AI is inside them. Production use means governance, security, and guardrails, and a path from a pilot to a system the organization runs.
            </p>
            <p>{SUPPORT_NOTE}</p>
            <p>Engagements are led by the principal.</p>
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
    </>
  );
}
