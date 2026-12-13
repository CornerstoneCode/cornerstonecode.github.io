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
  HEYPOCKET_SYNC_PATH,
  OPEN_SOURCE_PATH,
  LINKEDIN_URL,
  LOCATION,
  PRINCIPAL_CREDENTIALS,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
} from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export const metadata = pageMetadata({
  title: "About",
  description:
    "CornerstoneCode is a senior-led software firm in Birmingham, Alabama, working with companies across the country. Led by Mike Gotfryd, Founder & Principal.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-20 pt-32 lg:pb-28 lg:pt-40">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-10">About</p>
          <h1 className="display mt-6 max-w-4xl text-[clamp(2.7rem,6vw,5.5rem)] text-balance">
            We build, connect and lead the software a business depends on.
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-pretty text-mist">
            CornerstoneCode is a senior-led software firm in{" "}
            <Link href={BIRMINGHAM_PATH} className="underline decoration-ash underline-offset-4 hover:decoration-amber">
              {LOCATION}
            </Link>
            , working with companies across the country.
          </p>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="leads-heading">
        <Container className="grid items-center gap-10 py-20 lg:grid-cols-12 lg:gap-x-12 lg:py-28">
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
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="kicker">Who leads us</p>
            <h2 id="leads-heading" className="display mt-6 text-[clamp(2.75rem,5vw,4.75rem)] text-balance">
              {PRINCIPAL_NAME}
            </h2>
            <p className="mt-5 text-lg">{PRINCIPAL_ROLE}</p>
            <a
              href={LINKEDIN_URL}
              className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="mt-8 text-lg leading-relaxed text-pretty text-body">
              CornerstoneCode is led by our founder and principal, {PRINCIPAL_NAME}. Mike has spent more than a decade leading enterprise software, much of it in construction and field operations. He led an engineering organization of sixteen across three distributed teams and kept building alongside them, so he knows the difference between a plan that looks good and one that ships. He leads every engagement and is accountable for it.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="built-heading">
        <Container className="grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 id="built-heading" className="display text-[clamp(2.1rem,4vw,3.4rem)] text-balance">
              What our founder has built
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-pretty text-body lg:col-span-7 lg:col-start-6">
            <p>
              It started with a single custom system, because commercial software didn&apos;t fit how the business actually operated. That system made the next integration easier, and the one after that. Over time it became hundreds of integrations across more than thirty SaaS products, including Procore with an ERP, and Salesforce with JD Edwards and SAP SuccessFactors. Nobody set out to build an integration platform. Each piece simply made the next one cheaper.
            </p>
            <p>
              AI followed the same path. It began as a safe place for people to use generative models on data the company owned. That led to a knowledge layer, so answers reflected how the business really works, and then to agents connected to live systems. The result was a production agent platform running hundreds of agents across dozens of applications, with human approval, audit trails and automated evaluation. An AI-assisted way of engineering, spec first with review kept in step, delivered 2.3 times the throughput.
            </p>
            <p>
              Before that came field and operations software, including a crisis-reporting system on iOS and web, and a legacy intranet replaced with a custom platform.
            </p>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="work-heading">
        <Container className="grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 id="work-heading" className="display text-[clamp(2.1rem,4vw,3.4rem)]">
              How we work
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-pretty text-body lg:col-span-7 lg:col-start-6">
            We give you a straight recommendation, including when the right answer is to buy something or to leave a system alone. Every engagement starts with a small, fixed first step, so you can see how we think before committing to more. The work is senior-led from the first call to the day the software is running. You own the code, the documentation and the accounts at the end.
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="do-heading">
        <Container className="grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2 id="do-heading" className="display text-[clamp(2.1rem,4vw,3.4rem)]">
              What we do
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-pretty text-body lg:col-span-7 lg:col-start-6">
            <p>
              We build custom software, connect the systems you already use, modernize applications that have aged, provide fractional technical leadership, and bring in AI where it&apos;s worth it, with limits.
            </p>
            <p>
              We also publish open source. The{" "}
              <Link href={OPEN_SOURCE_PATH} className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover hover:decoration-bronze">
                open-source sector
              </Link>{" "}
              is where we maintain MIT-licensed developer tools, libraries, and plugins in public.{" "}
              <Link href={HEYPOCKET_SYNC_PATH} className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover hover:decoration-bronze">
                HeyPocket Sync
              </Link>{" "}
              is a free Obsidian community plugin that writes HeyPocket voice recorder summaries, action items, transcripts, People and Topics hubs, Bases views, and Canvas into local Markdown notes.
            </p>
          </div>
        </Container>
      </section>

      <Container className="pb-16">
        <p className="max-w-3xl text-sm leading-relaxed text-muted">{PRINCIPAL_CREDENTIALS}</p>
      </Container>

      <ClosingCta title="If you're weighing a project, we're glad to talk it through." />
    </>
  );
}
