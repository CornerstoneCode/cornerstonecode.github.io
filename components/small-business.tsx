import { BriefLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { DataFlow } from "@/components/data-flow";

export function SmallBusinessConnect() {
  return (
    <section aria-labelledby="small-business-heading" className="on-ink bg-ink text-bone">
      <Container className="py-10 lg:py-14">
        <p className="kicker">Small business</p>
        <h2 id="small-business-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4.25rem)] text-balance">
          The systems are already in the business.
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-mist">
          We connect the systems you already run, so the same record is not typed twice.
        </p>
        <DataFlow />
        <p className="mt-8 max-w-xl text-base leading-relaxed text-mist">
          The quote depends on which systems are in the job. You receive a fixed quote after a call.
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
    <section aria-labelledby="small-teaser-heading" className="border-t border-line bg-bone">
      <Container className="grid items-end gap-8 py-14 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-7">
          <p className="kicker">Small business</p>
          <h2 id="small-teaser-heading" className="display mt-4 max-w-xl text-[clamp(2rem,4vw,3.5rem)] text-balance">
            The systems are already in the business.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-body">
            We connect them so the same record is not typed twice. The quote depends on the systems, and you receive it after a call.
          </p>
        </div>
        <div className="lg:col-span-5">
          <p className="text-base leading-relaxed text-body">SaaS, ERP, custom apps, databases, files and SFTP.</p>
          <div className="mt-6">
            <TextLink href="/connect">See Connect</TextLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
