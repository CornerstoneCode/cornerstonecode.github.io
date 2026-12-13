import Image from "next/image";
import Link from "next/link";
import { BriefForm } from "@/components/brief-form";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { BriefLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { EngagementPath } from "@/components/engagement-path";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { OfferSummary } from "@/components/offer-card";
import { PracticeValue } from "@/components/practice-value";
import { SmallBusinessTeaser } from "@/components/small-business";
import { SoftName } from "@/components/soft-name";
import { homeFaqs } from "@/lib/faqs";
import { homeJsonLd } from "@/lib/json-ld";
import { clips, cornerstoneStill } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { offers } from "@/lib/offers";
import { openSourceProjects } from "@/lib/open-source";
import {
  HERO_HEADLINE,
  HERO_SUBHEAD,
  HERO_SUBLINE,
  LOCATION,
  OPEN_SOURCE_PATH,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  SITE_DESCRIPTION,
} from "@/lib/site";

const authority = [
  "14+ Years Enterprise Leadership",
  "30+ SaaS & ERP Integrations",
  "Production Multi-Agent AI & MCP",
  "Microsoft Azure, .NET & Open Source",
] as const;

const practices = [
  {
    code: "01",
    name: "Build",
    href: "/build",
    title: "Custom software",
    points: ["Internal tools and portals", "Web, desktop, and mobile applications", "The APIs behind them"],
  },
  {
    code: "02",
    name: "Connect",
    href: "/connect",
    title: "System integration",
    points: ["SaaS, ERP, and custom systems", "Data sync and workflow automation", "A person on steps that stay manual"],
  },
  {
    code: "03",
    name: "Modernize",
    href: "/modernize",
    title: "Legacy application modernization",
    points: ["Aging desktop and web applications", "Databases, reports, and old servers", "A path that keeps the business running"],
  },
  {
    code: "04",
    name: "Lead",
    href: "/lead",
    title: "Fractional CTO",
    points: ["One or two days a week", "Architecture reviews and roadmaps", "Standards for AI coding agents"],
  },
  {
    code: "05",
    name: "AI",
    href: "/ai",
    title: "Production AI",
    points: ["Assistants on your own documents", "Agents with limits and human approval", "A plan when a build is not first"],
  },
] as const;

const projectTags: Record<string, string> = {
  "/open-source/heypocket-sync": "TypeScript / Obsidian",
  "/open-source/efcore-sqlite-concurrency": "C# / .NET / NuGet",
  "/open-source/deployslim": "Python / GitHub Action",
};

export const metadata = pageMetadata({
  title: HERO_SUBHEAD,
  description: SITE_DESCRIPTION,
  path: "/",
  absolute: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd(homeFaqs, offers)} />

      <section className="on-ink relative h-svh min-h-[640px] overflow-x-clip text-bone" aria-labelledby="hero-heading">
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
              <BriefLink className="mt-6" />
            </div>
          </Container>
        </div>
      </section>

      <section aria-label="Practice record" className="on-ink border-y border-ink-line bg-raised text-bone">
        <Container className="grid grid-cols-2 lg:grid-cols-4">
          {authority.map((item, index) => (
            <p
              key={item}
              className={`px-4 py-4 text-sm font-medium leading-snug text-bone sm:px-5 ${index === 0 ? "" : "lg:border-l lg:border-ink-line"} ${index > 1 ? "border-t border-ink-line lg:border-t-0" : ""} ${index % 2 === 1 ? "border-l border-ink-line" : ""}`}
            >
              {item}
            </p>
          ))}
        </Container>
      </section>

      <section aria-labelledby="pillars-heading" className="bg-bone">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Services</p>
          <h2 id="pillars-heading" className="display mt-3 max-w-3xl text-[clamp(2.1rem,4vw,3.5rem)] text-balance">
            Build, connect, modernize, and lead
          </h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-6">
            {practices.map((practice) => (
              <li
                key={practice.href}
                className={
                  practice.code === "01" || practice.code === "02"
                    ? "xl:col-span-3"
                    : practice.code === "05"
                      ? "md:col-span-2 xl:col-span-2"
                      : "xl:col-span-2"
                }
              >
                <Link
                  href={practice.href}
                  className="card-rule group flex h-full flex-col border border-line bg-paper p-5 transition-colors hover:border-bronze"
                >
                  <p className="kicker">{practice.code}</p>
                  <h3 className="mt-3 text-xl font-medium tracking-tight group-hover:text-bronze">{practice.title}</h3>
                  <p className="mt-1 text-sm text-muted">{practice.name}</p>
                  <ul className="mt-4 space-y-2">
                    {practice.points.map((point) => (
                      <li key={point} className="border-t border-line pt-2 text-sm leading-snug text-body">
                        {point}
                      </li>
                    ))}
                  </ul>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="open-source-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Open source</p>
          <h2 id="open-source-heading" className="display mt-3 max-w-3xl text-[clamp(2.1rem,4vw,3.5rem)] text-balance">
            Tools we maintain in the open.
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-body">
            Consulting is one sector of CornerstoneCode. The other is MIT-licensed developer tools, libraries, and plugins we build and maintain in public.
          </p>
          <ul className="mt-8 grid gap-3 lg:grid-cols-3">
            {openSourceProjects.map((project) => (
              <li key={project.path}>
                <Link
                  href={project.path}
                  className="card-rule group flex h-full flex-col border border-line bg-paper p-5 transition-colors hover:border-bronze"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold tracking-wide text-bronze">{projectTags[project.path]}</p>
                    <p className="border border-line px-2 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                      MIT License
                    </p>
                  </div>
                  <h3 className="mt-4 text-xl font-medium tracking-tight text-balance break-words group-hover:text-bronze">
                    <SoftName name={project.name} />
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{project.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <TextLink href={OPEN_SOURCE_PATH}>See open source</TextLink>
          </div>
        </Container>
      </section>

      <SmallBusinessTeaser />

      <section aria-labelledby="offers-heading" className="border-t border-line bg-bone">
        <Container className="py-10 lg:py-14">
          <p className="kicker">First steps</p>
          <h2 id="offers-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Named first steps
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
            Six named scopes. Each has a length and a written outcome. The quote depends on the systems and the work. If you continue within 60 days, that fee is credited toward the next phase.
          </p>
          <ol className="mt-12 border-t border-line">
            {offers.map((offer, index) => (
              <li key={offer.slug}>
                <OfferSummary offer={offer} index={index} />
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <TextLink href="/offers">All starter offers</TextLink>
          </div>
        </Container>
      </section>

      <EngagementPath />

      <section aria-labelledby="senior-heading" className="on-ink relative overflow-x-clip border-t border-amber-seam bg-ink text-bone">
        <Image src={cornerstoneStill.src} alt="" fill sizes="100vw" className="parallax object-cover opacity-30" />
        <div className="absolute inset-0 bg-ink/86" />
        <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative py-10 lg:py-14">
          <p className="kicker">Practice</p>
          <h2 id="senior-heading" className="display mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.5rem)]">
            Why a senior-led practice
          </h2>
          <ul className="mt-10 max-w-3xl border-t border-ink-line">
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">
              CornerstoneCode is led by {PRINCIPAL_NAME}, {PRINCIPAL_ROLE}. He leads every engagement and is accountable for it.
            </li>
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">
              The person who designs the system is the person who builds it.
            </li>
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">
              Every engagement starts with a small, fixed first step, so you can see how we work before a larger scope.
            </li>
            <li className="border-b border-ink-line py-4 text-lg leading-relaxed text-mist">
              If the work does not make sense, we say so, and you keep the scoping notes.
            </li>
          </ul>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <BriefLink />
            <TextLink href="/about" tone="light">About</TextLink>
          </div>
        </Container>
      </section>

      <PracticeValue />

      <section aria-labelledby="faq-heading" className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-10 lg:py-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={homeFaqs} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="brief-heading" className="on-ink relative overflow-hidden border-t border-amber-seam bg-ink text-bone">
        <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative grid grid-cols-12 gap-x-6 gap-y-8 py-12 lg:py-16">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Contact</p>
            <h2 id="brief-heading" className="display mt-4 text-[clamp(2.4rem,5vw,4.5rem)] text-balance">
              If you&apos;re weighing a project, we&apos;re glad to talk it through.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-pretty text-mist">
              Tell us what you are working on. If we are not the right fit, we will say so. Or write directly to{" "}
              <ObfuscatedEmail className="font-semibold text-bone underline decoration-ash underline-offset-4 hover:decoration-amber" />.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <BriefForm tone="ink" />
          </div>
        </Container>
      </section>
    </>
  );
}
