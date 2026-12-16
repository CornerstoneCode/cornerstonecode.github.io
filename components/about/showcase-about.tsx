import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { ProfileLinks } from "@/components/profile-links";
import { SoftName } from "@/components/soft-name";
import { pageJsonLd } from "@/lib/json-ld";
import { openSourceProjects } from "@/lib/open-source";
import { showcaseTalks } from "@/lib/profile";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  PRINCIPAL_MARKS,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  SESSIONIZE_URL,
} from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export function ShowcaseAbout() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true })} />
      <section className="on-ink relative overflow-hidden bg-ink text-bone">
        <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">About</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] text-balance">{PRINCIPAL_NAME}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">
            {PRINCIPAL_ROLE} in {LOCATION}. CornerstoneCode is the open source he publishes.
          </p>
        </Container>
      </section>

      <section className="bg-stone" aria-labelledby="bio-heading">
        <Container className="py-8 lg:py-12">
          <div className="grid items-start gap-8 border border-line bg-paper p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Image
                src="/images/mike-gotfryd.webp"
                alt="Mike Gotfryd."
                width={800}
                height={800}
                sizes="(min-width: 1024px) 420px, 100vw"
                className="aspect-square h-auto w-full border border-line bg-stone object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="kicker">Bio</p>
              <h2 id="bio-heading" className="display mt-3 text-[clamp(2.2rem,4vw,3.5rem)] text-balance">
                Engineering, in public.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-pretty text-body">
                {PRINCIPAL_NAME} designs and builds production software. The work is .NET and Azure, enterprise agentic AI,
                and the integrations between the systems an organization already runs. He publishes the tools from that
                work as CornerstoneCode, under the MIT license, so anyone can read them.
              </p>
              <p className="mt-4 text-base leading-relaxed text-pretty text-body">
                He speaks, mentors, and takes part in Birmingham community events. The{" "}
                <a
                  href={SESSIONIZE_URL}
                  className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Sessionize profile
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                is the speaker bio.{" "}
                <a
                  href={LINKEDIN_URL}
                  className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                carries the community side, and the code is on{" "}
                <a
                  href={GITHUB_URL}
                  className="font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  GitHub
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {PRINCIPAL_MARKS.map((mark) => (
                  <li key={mark} className="border border-line bg-bone px-3 py-1.5 text-xs font-medium text-copy">
                    {mark}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <ProfileLinks />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="speaking-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Speaking</p>
          <h2 id="speaking-heading" className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] text-balance">
            Talks
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">Session titles from the Sessionize profile.</p>
          <ul className="mt-6 border-t border-line">
            {showcaseTalks.map((title, index) => (
              <li key={title} className="border-b border-line">
                <a
                  href={SESSIONIZE_URL}
                  className="grid grid-cols-[2.5rem_1fr] gap-2 py-4 text-base leading-snug text-copy underline decoration-transparent underline-offset-4 hover:decoration-bronze"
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
          </ul>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="projects-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Open source</p>
          <h2 id="projects-heading" className="display mt-3 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] text-balance">
            What is published
          </h2>
          <ul className="mt-8 border-t border-line">
            {openSourceProjects.map((project) => (
              <li key={project.path} className="border-b border-line py-6">
                <p className="text-sm font-semibold text-bronze">{project.stack}</p>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-balance break-words">
                  <Link href={project.path} className="underline decoration-transparent underline-offset-8 hover:decoration-bronze">
                    <SoftName name={project.name} />
                  </Link>
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-body">{project.summary}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="on-ink border-t border-amber-seam bg-ink text-bone" aria-labelledby="about-close-heading">
        <Container className="py-12 lg:py-16">
          <h2 id="about-close-heading" className="display max-w-3xl text-[clamp(2.2rem,4vw,3.5rem)] text-balance">
            A note about the work, a talk, or a collaboration.
          </h2>
          <div className="mt-6">
            <CtaLink href="/contact">Contact</CtaLink>
          </div>
        </Container>
      </section>
    </>
  );
}
