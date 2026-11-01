import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { ServiceIcon } from "@/components/icons";
import { organizationJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { servicePath, services } from "@/lib/services";
import { LOCATION, PRINCIPAL_NAME, SITE_DESCRIPTION, SITE_NAME, SUPPORT_NOTE } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${SITE_NAME} — Software consultancy`,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
});

const steps = [
  {
    title: "Discover",
    detail:
      "We learn the problem, the constraints, and what a good outcome looks like. The conversation stays specific to your system.",
  },
  {
    title: "Design",
    detail:
      "Architecture, experience, and a plan sized to the engagement. You can see what will be built before it is built.",
  },
  {
    title: "Build",
    detail:
      "We implement, integrate, and take the work through to production with the care the system deserves.",
  },
  {
    title: "Support",
    detail:
      "Retainers and ongoing partnership. The people who did the work stay available after launch.",
  },
];

export default function HomePage() {
  const audiences = services.filter((service) => service.audience);
  const jsonLd = organizationJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero-wash border-b border-line" aria-labelledby="hero-heading">
        <Container className="grid items-start gap-12 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="hero-enter lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Software consultancy
            </p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-xl font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
            >
              Software the business can stand on.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate">
              {SITE_NAME} is {PRINCIPAL_NAME}&apos;s consultancy in {LOCATION}. We build products,
              connect systems, modernize and host applications, and lead engineering work. AI is
              part of the practice, taken to production with care.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Start a project</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore services
              </ButtonLink>
            </div>
          </div>

          <aside className="hero-enter-late border border-line bg-raised p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              The practice
            </p>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-sm text-slate">Principal</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">{PRINCIPAL_NAME}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Based in</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">{LOCATION}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Practices</dt>
                <dd className="mt-1 font-serif text-2xl text-ink">Build, Connect, Modernize, Lead</dd>
              </div>
            </dl>
          </aside>
        </Container>
      </section>

      <section aria-labelledby="pillars-heading" className="py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <h2
              id="pillars-heading"
              className="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
            >
              Four pillars
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">
              Build, Connect, Modernize, and Lead. AI runs through each of them. It is not a pillar
              of its own.
            </p>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <li key={service.slug} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-raised p-6">
                  <div className="flex items-center justify-between">
                    <ServiceIcon slug={service.slug} className="size-6 text-accent" />
                    <span className="font-serif text-sm text-slate">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-ink">
                    <Link
                      href={servicePath(service.slug)}
                      className="underline decoration-accent underline-offset-4"
                    >
                      {service.name}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-base leading-relaxed text-slate">{service.summary}</p>
                  <p className="mt-6 font-serif text-lg italic text-ink">{service.tagline}</p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="audiences-heading" className="border-y border-line bg-raised py-20 sm:py-24">
        <Container>
          <h2 id="audiences-heading" className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Who we help
          </h2>
          <ul className="mt-12 grid gap-10 lg:grid-cols-3">
            {audiences.map((service) => (
              <li key={service.slug}>
                <h3 className="font-serif text-2xl text-ink">{service.audience?.name}</h3>
                <p className="mt-3 font-serif text-xl italic text-ink">{service.tagline}</p>
                <p className="mt-3 text-base leading-relaxed text-slate">{service.audience?.detail}</p>
                <p className="mt-4">
                  <Link
                    href={servicePath(service.slug)}
                    className="font-semibold text-accent underline underline-offset-4"
                  >
                    {service.name}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="process-heading" className="py-20 sm:py-24">
        <Container>
          <div className="max-w-2xl">
            <h2 id="process-heading" className="font-serif text-3xl tracking-tight text-ink sm:text-4xl">
              How we work
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate">{SUPPORT_NOTE}</p>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.title}>
                <p className="font-serif text-sm text-accent">0{index + 1}</p>
                <h3 className="mt-3 font-serif text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate">{step.detail}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="ai-heading" className="on-dark bg-navy py-20 text-paper sm:py-24">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="ai-heading" className="font-serif text-3xl tracking-tight sm:text-4xl">
              AI, throughout the work
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-paper-muted lg:col-span-7">
            <p>
              AI is not a separate offer bolted on at the end. It shows up in products we build, in
              the MCP servers that connect agents to real systems, in what a modernized application
              can take on, and in the leadership that decides what should stay manual.
            </p>
            <p>
              The standard is the same in each case. Governance, security, and guardrails come
              before scale. A pilot is useful when there is a responsible way from that pilot into
              production.
            </p>
          </div>
        </Container>
      </section>

      <div className="pt-20 sm:pt-24">
        <CtaBand
          title="Tell us what needs to be built, connected, or decided."
          lede="A short note is enough. Name the pillar if you know it. If you do not, say what is in the way."
        />
      </div>
    </>
  );
}
