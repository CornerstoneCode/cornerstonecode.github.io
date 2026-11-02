import { BriefLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { Mark } from "@/components/mark";
import { pageMetadata } from "@/lib/metadata";
import { LOCATION, PRINCIPAL_NAME, SITE_NAME, SUPPORT_NOTE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: `${SITE_NAME} is the software consultancy of ${PRINCIPAL_NAME}, a principal architect in ${LOCATION}.`,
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
    <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
      <div className="col-span-12 lg:col-span-7">
        <p className="meta">About</p>
        <h1 className="mt-4 max-w-full text-[clamp(2rem,8.4vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.05em]">
          {SITE_NAME}
        </h1>
        <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-muted">
          <p>
            {SITE_NAME} is {PRINCIPAL_NAME}&apos;s practice in {LOCATION}. He is a principal
            architect. The experience behind the work is enterprise AI agent platforms, the Model
            Context Protocol, and .NET and Azure integrations.
          </p>
          <p>
            Four pillars cover the engagements: Build, Connect, Modernize, and Lead. AI is inside
            them. Production use means governance, security, and guardrails, and a path from a
            pilot to a system the organization runs.
          </p>
          <p>{SUPPORT_NOTE}</p>
          <p>Engagements are led by the principal.</p>
        </div>
        <div className="mt-10">
          <BriefLink />
        </div>
      </div>
      <aside className="col-span-12 lg:col-span-4 lg:col-start-9">
        <Mark className="size-16 text-text" />
        <dl className="mt-10 border-t border-line">
          {facts.map(([term, detail]) => (
            <div key={term} className="border-b border-line py-4">
              <dt className="meta">{term}</dt>
              <dd className="mt-2 text-base text-text">{detail}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </Container>
  );
}
