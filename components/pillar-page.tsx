import Link from "next/link";
import { BuildVsBuy } from "@/components/build/build-vs-buy";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { ClosingCta } from "@/components/closing-cta";
import { RecordDiagram } from "@/components/connect/record-diagram";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { LedBy } from "@/components/led-by";
import { buildJsonLd, pageJsonLd } from "@/lib/json-ld";
import { connectJsonLd } from "@/lib/json-ld";
import { getOffer } from "@/lib/offers";
import { offersOnPillar, type Pillar } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";

export function PillarPage({ pillar }: { pillar: Pillar }) {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: pillar.name, path: pillarPath(pillar.slug) },
  ];
  const data =
    pillar.slug === "build"
      ? buildJsonLd(pillar.faqs, getOffer("build-blueprint"))
      : pillar.slug === "connect"
        ? connectJsonLd(pillar.faqs, getOffer("integration-audit"))
        : pageJsonLd({ crumbs, pillar, offers: offersOnPillar(pillar), faqs: pillar.faqs });

  return (
    <>
      <JsonLd data={data} />

      <section className="on-ink bg-ink text-bone" aria-labelledby="pillar-heading">
        <Container className="pb-20 pt-32 lg:pb-28 lg:pt-40">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-10">{pillar.name}</p>
          <h1 id="pillar-heading" className="display mt-6 max-w-4xl text-[clamp(2.7rem,6vw,5.6rem)] text-balance">
            {pillar.heroLine}
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-pretty text-mist">{pillar.subhead}</p>
          <div className="mt-10">
            <BriefLink label={pillar.cta} />
          </div>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="scope-heading">
        <Container className="py-20 lg:py-28">
          <h2 id="scope-heading" className="display max-w-3xl text-[clamp(2.2rem,4.5vw,3.75rem)] text-balance">
            {pillar.scopeLabel}
          </h2>
          <ol className="mt-12 max-w-3xl border-t border-line">
            {pillar.scopeItems.map((item, index) => (
              <li key={item} className="grid grid-cols-12 gap-4 border-b border-line py-6">
                <span className="kicker kicker-quiet col-span-2 pt-1 sm:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="col-span-10 text-lg leading-relaxed text-pretty sm:col-span-11">{item}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="approach-heading">
        <Container className="grid gap-10 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <p className="kicker">How we approach it</p>
            <h2 id="approach-heading" className="display mt-4 text-[clamp(2.1rem,4vw,3.5rem)] text-balance">
              {pillar.approachTitle}
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-pretty text-body lg:col-span-6 lg:col-start-7">
            {pillar.approach.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {pillar.slug === "connect" ? (
            <div className="lg:col-span-12">
              <RecordDiagram />
            </div>
          ) : null}
        </Container>
      </section>

      {pillar.slug === "build" ? <BuildVsBuy /> : null}

      <section className="border-y border-line bg-stone" aria-labelledby="start-heading">
        <Container className="py-20 lg:py-28">
          <p className="kicker">How it starts</p>
          <h2 id="start-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,3.75rem)] text-balance">
            A small, fixed first step.
          </h2>
          <div className={`mt-12 grid gap-12 ${pillar.steps.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`}>
            {pillar.steps.map((step) => (
              <article key={step.name}>
                <h3 className="text-2xl font-medium tracking-tight">{step.name}</h3>
                <p className="kicker kicker-quiet mt-3">{step.length}</p>
                <p className="mt-4 text-lg leading-relaxed text-pretty text-body">{step.detail}</p>
              </article>
            ))}
          </div>
          {pillar.aside ? (
            <p className="mt-10 max-w-3xl text-lg leading-relaxed text-pretty">
              {pillar.aside.body}{" "}
              <Link href={pillar.aside.href} className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover hover:decoration-bronze">
                {pillar.aside.label}
              </Link>
            </p>
          ) : null}
        </Container>
      </section>

      <LedBy />

      <section className="bg-bone" aria-labelledby="faq-heading">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-20 lg:py-28">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">{pillar.name}</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={pillar.faqs} />
          </div>
        </Container>
      </section>

      <ClosingCta title={pillar.close} />
    </>
  );
}
