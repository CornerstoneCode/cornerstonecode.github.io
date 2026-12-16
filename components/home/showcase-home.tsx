import Link from "next/link";
import Image from "next/image";
import { CtaLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { MediaLoop } from "@/components/media-loop";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { PlumbLine } from "@/components/plumb-line";
import { ProfileLinks } from "@/components/profile-links";
import { SoftName } from "@/components/soft-name";
import { homeJsonLd } from "@/lib/json-ld";
import { clips } from "@/lib/media";
import { showcaseTalks } from "@/lib/profile";
import { openSourceProjects } from "@/lib/open-source";
import {
  CONTACT_LABEL,
  GITHUB_URL,
  HERO_LINE_ONE,
  HERO_LINE_TWO,
  HERO_SUPPORT,
  LINKEDIN_URL,
  LOCATION,
  OPEN_SOURCE_PATH,
  PRINCIPAL_MARKS,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  SESSIONIZE_URL,
} from "@/lib/site";

const focus = [
  [".NET and Azure", "Principal architect"],
  ["Agentic AI", "Enterprise integrations"],
  ["Open source", "Published as CornerstoneCode"],
  ["Birmingham", "Community and mentoring"],
] as const;

export function ShowcaseHome() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <PlumbLine />

      <section id="hero" className="on-ink relative h-svh min-h-[640px] overflow-x-clip text-bone" aria-labelledby="hero-heading">
        <MediaLoop clip={clips.hero} priority />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ink/80 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="grid min-w-0 items-end gap-y-8 pb-12 lg:grid-cols-12 lg:gap-x-10 lg:pb-20">
            <div className="min-w-0 lg:col-span-7">
              <h1 id="hero-heading" className="display rise max-w-full text-balance text-[clamp(2.35rem,10.5vw,5.25rem)]">
                <span className="block">{HERO_LINE_ONE}</span>
                <span className="block">{HERO_LINE_TWO}</span>
              </h1>
            </div>
            <div className="min-w-0 w-full lg:col-span-4 lg:col-start-9 lg:max-w-sm lg:pb-1">
              <p className="rise rise-late max-w-full text-base leading-relaxed text-pretty text-mist">{HERO_SUPPORT}</p>
              <p className="kicker kicker-quiet mt-4 max-w-full text-pretty">{LOCATION}</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <CtaLink href="/contact">{CONTACT_LABEL}</CtaLink>
                <TextLink href={OPEN_SOURCE_PATH} tone="light">
                  Open source
                </TextLink>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <section id="focus" aria-label="Focus" className="on-ink border-y border-ink-line bg-raised text-bone">
        <Container className="grid grid-cols-2 py-5 lg:grid-cols-4">
          {focus.map(([title, detail], index) => (
            <div
              key={title}
              className={`px-4 py-3 sm:px-5 ${index % 2 === 1 ? "border-l border-ink-line" : ""} ${index > 1 ? "border-t border-ink-line lg:border-t-0" : ""} ${index > 0 ? "lg:border-l lg:border-ink-line" : ""}`}
            >
              <p className="text-base font-medium leading-snug text-bone">{title}</p>
              <p className="mt-1 text-sm leading-snug text-mist">{detail}</p>
            </div>
          ))}
        </Container>
      </section>

      <section id="intro" aria-labelledby="intro-heading" className="bg-stone">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-14 lg:py-20">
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
            <p className="kicker">About</p>
            <h2 id="intro-heading" className="display mt-4 text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
              {PRINCIPAL_NAME}
            </h2>
            <p className="mt-3 text-lg text-bronze">{PRINCIPAL_ROLE}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-copy">
              {PRINCIPAL_NAME} is an engineering leader and principal architect. He works in .NET and Azure, on enterprise
              agentic AI, and on the integrations that let those systems work together. CornerstoneCode is where that work
              is published in the open. The speaker bio is on{" "}
              <a
                href={SESSIONIZE_URL}
                className="font-semibold underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
                rel="noopener noreferrer"
                target="_blank"
              >
                Sessionize
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {PRINCIPAL_MARKS.map((mark) => (
                <li key={mark} className="border border-line bg-bone px-3 py-1.5 text-xs font-medium text-copy">
                  {mark}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TextLink href="/about">More about Mike</TextLink>
            </div>
          </div>
        </Container>
      </section>

      <section id="projects" aria-labelledby="projects-heading" className="on-ink bg-ink text-bone">
        <Container className="py-16 lg:py-24">
          <p className="kicker">Open source</p>
          <h2 id="projects-heading" className="display mt-4 max-w-5xl text-[clamp(2.5rem,5.5vw,5.5rem)] text-balance">
            Projects in public.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">
            MIT licensed. The source is on GitHub, and each page here describes what the project does.
          </p>
          <ol className="mt-12 border-t border-ink-line">
            {openSourceProjects.map((project) => (
              <li key={project.path} className="border-b border-ink-line py-8">
                <p className="text-sm font-semibold text-amber">{project.stack}</p>
                <h3 className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.05] tracking-tight text-balance break-words">
                  <Link href={project.path} className="underline decoration-transparent underline-offset-8 hover:decoration-amber">
                    <SoftName name={project.name} />
                  </Link>
                </h3>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-mist">{project.summary}</p>
                <p className="mt-4">
                  <a
                    href={project.repoUrl}
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-bone underline decoration-ash underline-offset-4 hover:decoration-amber"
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
          <p className="mt-8">
            <a
              href={GITHUB_URL}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-bone underline decoration-ash underline-offset-4 hover:decoration-amber"
              rel="noopener noreferrer"
              target="_blank"
            >
              github.com/CornerstoneCode
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </Container>
      </section>

      <section id="talks" aria-labelledby="talks-heading" className="bg-bone">
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-5">
            <p className="kicker">Talks and community</p>
            <h2 id="talks-heading" className="display mt-4 text-[clamp(2.5rem,5.5vw,4.5rem)] text-balance">
              Speaking, mentoring, and Birmingham.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-body">
              The writing lives with the projects and the talks: READMEs, notes, and the sessions below. He also mentors
              and takes part in Birmingham community events.{" "}
              <a
                href={LINKEDIN_URL}
                className="font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
                rel="noopener noreferrer"
                target="_blank"
              >
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{" "}
              is where that side of the work shows up.
            </p>
            <div className="mt-6">
              <ProfileLinks />
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol className="border-t border-line">
              {showcaseTalks.map((title, index) => (
                <li key={title} className="border-b border-line py-4">
                  <a
                    href={SESSIONIZE_URL}
                    className="grid grid-cols-[2.5rem_1fr] gap-2 text-base leading-snug text-copy underline decoration-transparent underline-offset-4 hover:decoration-bronze"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <span className="kicker pt-1" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      {title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section id="close" aria-labelledby="close-heading" className="on-ink border-t border-amber-seam bg-ink text-bone">
        <Container className="py-12 lg:py-20">
          <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.5rem,5.5vw,5rem)] text-balance">
            Open source, a talk, or a collaboration.
          </h2>
          <p className="mt-5 max-w-[62ch] text-[clamp(1.125rem,1.4vw,1.375rem)] leading-relaxed text-pretty text-mist">
            Send a note about a project, a speaking invitation, or an idea to work on together.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <CtaLink href="/contact">{CONTACT_LABEL}</CtaLink>
            <p className="text-base text-mist">
              or write to{" "}
              <ObfuscatedEmail className="font-semibold text-bone underline decoration-ash underline-offset-4 hover:decoration-amber" />
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
