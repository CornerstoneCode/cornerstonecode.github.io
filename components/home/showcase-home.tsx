import Link from "next/link";
import Image from "next/image";
import { TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MarketFigure } from "@/components/market-figure";
import { MediaLoop } from "@/components/media-loop";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { ProfileLinks } from "@/components/profile-links";
import { SoftName } from "@/components/soft-name";
import { homeJsonLd } from "@/lib/json-ld";
import { MARKET_INTELLIGENCE_LEAD, MARKET_INTELLIGENCE_PATH, MARKET_INTELLIGENCE_SUMMARY, MARKET_INTELLIGENCE_TITLE } from "@/lib/market-intelligence";
import { clips } from "@/lib/media";
import { deployslimProject, efcoreProject, heypocketProject, heypocketShots } from "@/lib/open-source";
import { communityItems, showcaseBackground, showcaseLead, showcaseStage, showcaseTalks } from "@/lib/profile";
import {
  GITHUB_URL,
  HERO_LINE_ONE,
  HERO_SUPPORT,
  LOCATION,
  OPEN_SOURCE_PATH,
  SESSIONIZE_URL,
} from "@/lib/site";

const sectionHeading = "mt-3 text-2xl font-medium tracking-tight text-balance sm:text-3xl";

const featured = [
  {
    project: efcoreProject,
    facts: "15,000+ NuGet downloads. Latest version 10.1.1.",
  },
  {
    project: heypocketProject,
    facts: "Listed in the Obsidian community plugin directory.",
  },
  {
    project: deployslimProject,
    facts: "Pre-compresses static web assets with Brotli and Gzip.",
  },
] as const;

const pocketShot = heypocketShots[0];

export function ShowcaseHome() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />

      <section id="hero" className="on-ink relative h-svh min-h-[640px] overflow-x-clip text-bone" aria-labelledby="hero-heading">
        <MediaLoop clip={clips.hero} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="grid min-w-0 items-end gap-y-8 pb-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-20">
            <div className="min-w-0 lg:col-span-7">
              <h1 id="hero-heading" className="display rise max-w-full text-balance text-[clamp(2.75rem,8vw,5.25rem)]">
                {HERO_LINE_ONE}
              </h1>
            </div>
            <div className="min-w-0 w-full lg:col-span-4 lg:col-start-9 lg:max-w-sm lg:pb-1">
              <p className="rise rise-late max-w-full text-base leading-relaxed text-pretty text-mist">{HERO_SUPPORT}</p>
              <p className="kicker kicker-quiet mt-4 max-w-full text-pretty">{LOCATION}</p>
              <div className="mt-4 flex flex-col items-start">
                <TextLink href="#projects" tone="light">
                  Open source
                </TextLink>
                <TextLink href="#contact" tone="light">
                  Contact
                </TextLink>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section id="intro" aria-labelledby="intro-heading" className="bg-stone">
        <Container className="grid items-start gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <div className="lg:col-span-5">
            <Image
              src="/images/mike-gotfryd.webp"
              alt="Mike Gotfryd."
              width={800}
              height={800}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-square h-auto w-full border border-line object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 id="intro-heading" className={sectionHeading}>
              About
            </h2>
            <div className="mt-5 max-w-xl space-y-4 text-base leading-relaxed text-pretty text-copy">
              <p>{showcaseLead}</p>
              <p>{showcaseBackground}</p>
            </div>
            <div className="mt-4">
              <ProfileLinks />
            </div>
            <div className="mt-2">
              <TextLink href="/about">More about me</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="selected-work" aria-labelledby="selected-work-heading" className="scroll-mt-24 border-t border-line bg-bone">
        <Container className="py-12 lg:py-16">
          <h2 id="selected-work-heading" className={sectionHeading}>
            Selected work
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">{MARKET_INTELLIGENCE_SUMMARY}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">{MARKET_INTELLIGENCE_LEAD}</p>
          <MarketFigure id="overview" />
          <p className="mt-4">
            <TextLink href={MARKET_INTELLIGENCE_PATH}>{MARKET_INTELLIGENCE_TITLE}</TextLink>
          </p>
        </Container>
      </section>

      <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24 border-t border-line bg-stone">
        <Container className="py-12 lg:py-16">
          <h2 id="projects-heading" className={sectionHeading}>
            Open source
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
            I publish my open source work as CornerstoneCode on GitHub.
          </p>
          <ol className="mt-8 border-t border-line">
            {featured.map(({ project, facts }) => (
              <li key={project.path} className="border-b border-line py-8">
                <h3 className="text-xl font-medium tracking-tight text-balance break-words">
                  <Link href={project.path} className="underline decoration-transparent underline-offset-8 hover:decoration-bronze">
                    <SoftName name={project.name} />
                  </Link>
                </h3>
                <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-body">{facts}</p>
                {project.path === deployslimProject.path ? null : (
                  <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-body">{project.summary}</p>
                )}
                {project.path === heypocketProject.path ? (
                  <figure className="mt-5 max-w-3xl">
                    <Image
                      src={pocketShot.src}
                      alt={pocketShot.alt}
                      width={pocketShot.width}
                      height={pocketShot.height}
                      sizes="(min-width: 1024px) 48rem, 100vw"
                      className="h-auto w-full border border-line"
                    />
                    <figcaption className="mt-2 text-sm leading-relaxed text-body">{pocketShot.caption}</figcaption>
                  </figure>
                ) : null}
                <p className="mt-3">
                  <a
                    href={project.repoUrl}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Repository
                    <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                  </a>
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-6">
            <a
              href={GITHUB_URL}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
              rel="noopener noreferrer"
              target="_blank"
            >
              github.com/CornerstoneCode
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
          <div className="mt-1">
            <TextLink href={OPEN_SOURCE_PATH}>All open source</TextLink>
          </div>
        </Container>
      </section>

      <section id="talks" aria-labelledby="talks-heading" className="scroll-mt-24 border-t border-line bg-bone">
        <Container className="py-12 lg:py-16">
          <h2 id="talks-heading" className={sectionHeading}>
            Speaking
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">{showcaseStage}</p>
          <ul className="mt-6 max-w-3xl border-t border-line">
            {showcaseTalks.map((talk) => (
              <li key={talk.title} className="border-b border-line py-4">
                <p className="kicker">{talk.topic}</p>
                <p className="mt-2 text-base leading-snug text-copy">{talk.title}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <a
              href={SESSIONIZE_URL}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
              rel="noopener noreferrer"
              target="_blank"
            >
              Sessionize
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </Container>
      </section>

      <section id="community" aria-labelledby="community-heading" className="scroll-mt-24 border-t border-line bg-stone">
        <Container className="py-12 lg:py-16">
          <h2 id="community-heading" className={sectionHeading}>
            Community and mentoring
          </h2>
          <ul className="mt-6 max-w-2xl border-t border-line">
            {communityItems.map((item) => (
              <li key={item} className="border-b border-line py-3 text-base leading-snug text-copy">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 border-t border-line bg-stone">
        <Container className="py-12 lg:py-16">
          <h2 id="contact-heading" className={sectionHeading}>
            Contact
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
            Write to me about open source, a talk, or working on something together.
          </p>
          <div className="mt-4 flex flex-col items-start">
            <TextLink href="/contact">Contact</TextLink>
            <p className="text-base text-body">
              or{" "}
              <ObfuscatedEmail className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze" />
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
