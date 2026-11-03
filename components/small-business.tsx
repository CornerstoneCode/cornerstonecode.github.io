import { BriefLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { DataFlow } from "@/components/data-flow";

const tools = ["SaaS", "ERP", "Custom apps", "Databases", "Files and SFTP"] as const;

export function SmallBusinessConnect() {
  return (
    <section aria-labelledby="small-business-heading" className="on-ink bg-ink text-bone">
      <Container className="py-16 lg:py-24">
        <p className="kicker text-amber">Small business</p>
        <h2 id="small-business-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4.25rem)]">
          No in-house developer required.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-bone/85">
          Hire CornerstoneCode to connect the systems you already run, so the same record stops getting typed twice.
        </p>
        <DataFlow />
        <ul className="mt-8 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <li key={tool} className="border border-bone/25 px-3 py-2 text-sm">
              {tool}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/80">
          The quote depends on which systems are in the job. You get a fixed quote after a free call.
        </p>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <BriefLink />
          <TextLink href="/contact" tone="light">
            Get a quote
          </TextLink>
        </div>
      </Container>
    </section>
  );
}

export function SmallBusinessTeaser() {
  return (
    <section aria-labelledby="small-teaser-heading" className="border-t border-stone bg-bone">
      <Container className="grid items-end gap-8 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="kicker text-body">Small business</p>
          <h2 id="small-teaser-heading" className="display mt-4 max-w-xl text-[clamp(2rem,4vw,3.5rem)]">
            No in-house developer. The systems are already in the business.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-body">
            We connect them so nobody re-keys the same record. The quote depends on the systems. You get a fixed quote after a free call.
          </p>
        </div>
        <div className="lg:col-span-5">
          <ul className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <li key={tool} className="border border-stone bg-bone px-3 py-2 text-sm text-ink">
                {tool}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <TextLink href="/connect">See Connect</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
