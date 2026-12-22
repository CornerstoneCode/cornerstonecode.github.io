import Image from "next/image";
import Link from "next/link";
import { TextLink } from "@/components/brief-link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { ProfileLinks } from "@/components/profile-links";
import { SoftName } from "@/components/soft-name";
import { pageJsonLd } from "@/lib/json-ld";
import { deployslimProject, efcoreProject, heypocketProject } from "@/lib/open-source";
import { communityItems, showcaseBackground, showcaseLead, showcaseStage, showcaseTalks } from "@/lib/profile";
import { SESSIONIZE_URL, SPEAKING_PATH } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

const sectionHeading = "text-2xl font-medium tracking-tight text-balance sm:text-3xl";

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

export function ShowcaseAbout() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <h1 className="mt-8 max-w-3xl text-4xl font-medium tracking-tight text-balance">About</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{showcaseLead}</p>
        </Container>
      </section>

      <section className="bg-stone" aria-labelledby="bio-heading">
        <Container className="grid items-start gap-8 py-10 lg:grid-cols-12 lg:gap-14 lg:py-14">
          <div className="lg:col-span-5">
            <Image
              src="/images/mike-gotfryd.webp"
              alt="Mike Gotfryd."
              width={800}
              height={800}
              sizes="(min-width: 1024px) 420px, 100vw"
              className="aspect-square h-auto w-full border border-line object-cover object-top"
            />
          </div>
          <div className="lg:col-span-7">
            <h2 id="bio-heading" className={sectionHeading}>
              Bio
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-body">{showcaseBackground}</p>
            <div className="mt-4">
              <ProfileLinks />
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="projects-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="projects-heading" className={sectionHeading}>
            Open source
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
            I publish my open source work as CornerstoneCode on GitHub.
          </p>
          <ul className="mt-6 max-w-3xl border-t border-line">
            {featured.map(({ project, facts }) => (
              <li key={project.path} className="border-b border-line py-5">
                <h3 className="text-xl font-medium tracking-tight text-balance break-words">
                  <Link href={project.path} className="underline decoration-transparent underline-offset-8 hover:decoration-bronze">
                    <SoftName name={project.name} />
                  </Link>
                </h3>
                <p className="mt-2 text-base leading-relaxed text-body">{facts}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="speaking-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="speaking-heading" className={sectionHeading}>
            Speaking
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">{showcaseStage}</p>
          <ul className="mt-6 max-w-3xl border-t border-line">
            {showcaseTalks.map((talk) => (
              <li key={talk.title} className="border-b border-line py-4">
                <p className="kicker">{talk.topic}</p>
                <p className="mt-2 text-base leading-snug text-copy">
                  <Link href={SPEAKING_PATH} className="underline decoration-transparent underline-offset-8 hover:decoration-bronze">
                    {talk.title}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col items-start">
            <TextLink href={SPEAKING_PATH}>All talks</TextLink>
            <a
              href={SESSIONIZE_URL}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
              rel="noopener noreferrer"
              target="_blank"
            >
              Sessionize
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="community-heading">
        <Container className="py-10 lg:py-14">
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

      <section className="border-t border-line bg-stone" aria-labelledby="about-close-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="about-close-heading" className={sectionHeading}>
            Contact
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-body">
            Write to me about open source, a talk, or working on something together.
          </p>
          <div className="mt-2">
            <TextLink href="/contact">Contact</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
