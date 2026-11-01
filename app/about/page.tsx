import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { LOCATION, PRINCIPAL_NAME, SITE_NAME, SUPPORT_NOTE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description: `${SITE_NAME} is the software consultancy of ${PRINCIPAL_NAME}, a principal architect and engineering leader in ${LOCATION}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={`About ${SITE_NAME}`}
        lede={`${SITE_NAME} is the software consultancy of ${PRINCIPAL_NAME}, a principal architect and engineering leader based in ${LOCATION}.`}
      />
      <section aria-labelledby="approach-heading" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-slate lg:col-span-7">
            <h2 id="approach-heading" className="font-serif text-3xl tracking-tight text-ink">
              How the practice works
            </h2>
            <p>
              The practice is for teams that need senior judgment and someone who will still do the
              work. {PRINCIPAL_NAME}&apos;s experience is in enterprise AI agent platforms, the Model
              Context Protocol, and .NET and Azure integrations. Engagements stay close to that
              experience.
            </p>
            <p>
              Four pillars cover the work: Build, Connect, Modernize, and Lead. AI is woven through
              them rather than sold as a separate line. When the goal is production use, the
              conversation includes governance, security, and guardrails, and a path from a pilot
              to something the organization can run.
            </p>
            <p>{SUPPORT_NOTE}</p>
            <p>You work with the principal responsible for the architecture.</p>
          </div>
          <aside className="h-fit border border-line bg-raised p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-serif text-2xl text-ink">Facts</h2>
            <dl className="mt-6 space-y-5">
              <Fact term="Principal" detail={PRINCIPAL_NAME} />
              <Fact term="Role" detail="Principal architect and engineering leader" />
              <Fact term="Location" detail={LOCATION} />
              <Fact
                term="Experience"
                detail="Enterprise AI agent platforms, MCP, .NET and Azure integrations"
              />
              <Fact term="Pillars" detail="Build, Connect, Modernize, Lead" />
            </dl>
          </aside>
        </Container>
      </section>
      <CtaBand
        title="If the work fits, start a conversation."
        lede="Tell us which pillar is closest, or describe the problem in your own words."
      />
    </>
  );
}

function Fact({ term, detail }: { term: string; detail: string }) {
  return (
    <div>
      <dt className="text-sm text-slate">{term}</dt>
      <dd className="mt-1 text-base font-semibold text-ink">{detail}</dd>
    </div>
  );
}
