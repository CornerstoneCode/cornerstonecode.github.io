import Link from "next/link";
import { TextLink } from "@/components/brief-link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { ExternalLinks } from "@/components/external-links";
import { JsonLd } from "@/components/json-ld";
import { PointList } from "@/components/point-list";
import { SoftName } from "@/components/soft-name";
import { openSourceHubNodes, pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import {
  OPEN_SOURCE_DESCRIPTION,
  OPEN_SOURCE_TITLE,
  openSourceCrumb,
  openSourcePractices,
  openSourceProjects,
} from "@/lib/open-source";
import { siteConfig } from "@/lib/site-config";
import { CONTACT_LABEL, CONVERSATION_CTA, GITHUB_URL, OPEN_SOURCE_PATH } from "@/lib/site";

const crumbs = [{ name: "Home", path: "/" }, openSourceCrumb];

const orgLink = [{ href: GITHUB_URL, label: "CornerstoneCode on GitHub" }] as const;

export const metadata = pageMetadata({
  title: OPEN_SOURCE_TITLE,
  description: OPEN_SOURCE_DESCRIPTION,
  path: OPEN_SOURCE_PATH,
});

export default function OpenSourcePage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, extra: openSourceHubNodes() })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-10">Open source</p>
          <h1 className="display mt-6 max-w-4xl text-[clamp(2.7rem,6vw,5.5rem)] text-balance">
            {siteConfig.consultingEnabled ? "Developer tools we maintain in public." : "Developer tools I maintain in public."}
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-pretty text-mist">{OPEN_SOURCE_DESCRIPTION}</p>
          <ExternalLinks links={orgLink} tone="light" />
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="projects-heading">
        <Container className="py-12 lg:py-16">
          <p className="kicker">Shipped</p>
          <h2 id="projects-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,3.75rem)] text-balance">
            Projects in public.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            Each project is MIT licensed. The source is on GitHub, and the page here describes what it does.
          </p>
          <ol className="mt-12 border-t border-line">
            {openSourceProjects.map((project, index) => (
              <li key={project.path} className="border-b border-line py-10">
                <div className="grid grid-cols-12 gap-x-6 gap-y-4">
                  <p className="kicker kicker-quiet col-span-12 lg:col-span-2">{String(index + 1).padStart(2, "0")}</p>
                  <div className="col-span-12 lg:col-span-10">
                    <p className="text-sm font-semibold text-bronze">{project.stack}</p>
                    <h3 className="display mt-3 text-[clamp(1.8rem,3vw,2.7rem)] text-balance break-words">
                      <Link href={project.path} className="underline decoration-line underline-offset-8 hover:decoration-bronze">
                        <SoftName name={project.name} />
                      </Link>
                    </h3>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-body">{project.summary}</p>
                    <ExternalLinks links={project.links} tone="dark" />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="maintain-heading">
        <Container className="py-12 lg:py-16">
          <p className="kicker">Maintenance</p>
          <h2 id="maintain-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,3.75rem)] text-balance">
            {siteConfig.consultingEnabled ? "How we contribute and maintain" : "How I contribute and maintain"}
          </h2>
          <PointList items={openSourcePractices} />
        </Container>
      </section>

      <section className="on-ink border-t border-ink-line bg-raised text-bone" aria-labelledby="contribute-heading">
        <Container className="py-14 lg:py-16">
          <p className="kicker">Contribute</p>
          <h2 id="contribute-heading" className="display mt-4 max-w-3xl text-[clamp(2rem,4vw,3.2rem)] text-balance">
            Issues and pull requests are welcome.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">
            {siteConfig.consultingEnabled
              ? "Start from the organization, or open an issue on the project you are using."
              : "Start from github.com/CornerstoneCode, or open an issue on the project you are using."}
          </p>
          <p className="mt-6">
            <a
              href={GITHUB_URL}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-bone underline decoration-ash underline-offset-4 hover:decoration-amber"
            >
              github.com/CornerstoneCode
            </a>
          </p>
        </Container>
      </section>

      <section className="on-ink relative overflow-hidden border-t border-amber-seam bg-ink text-bone" aria-labelledby="close-heading">
        <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
        <Container className="relative py-12 lg:py-16">
          <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] text-balance">
            {siteConfig.consultingEnabled ? "If a team needs more than the published code." : "Questions about a project, a talk, or a collaboration."}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-mist">
            {siteConfig.consultingEnabled
              ? "Explore the GitHub organization, or contact us about a custom extension or commercial support."
              : "The repositories are the source of truth. A note is welcome about the code, a speaking invitation, or working on something in the open."}
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href={GITHUB_URL}
              className="btn-amber inline-flex min-h-11 items-center justify-center px-5 text-center text-sm font-semibold"
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub organization
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <TextLink href="/contact" tone="light">
              {siteConfig.consultingEnabled ? CONVERSATION_CTA : CONTACT_LABEL}
            </TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
