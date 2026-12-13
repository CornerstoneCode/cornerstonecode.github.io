import { TextLink } from "@/components/brief-link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { ExternalLinks } from "@/components/external-links";
import { JsonLd } from "@/components/json-ld";
import { PointList } from "@/components/point-list";
import { SoftName } from "@/components/soft-name";
import { openSourceNodes, pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { efcoreMechanisms, efcoreProject, efcoreStops, openSourceCrumb } from "@/lib/open-source";
import { OPEN_SOURCE_PATH, SITE_NAME } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  openSourceCrumb,
  { name: efcoreProject.crumb, path: efcoreProject.path },
];

export const metadata = pageMetadata({
  title: efcoreProject.name,
  description: efcoreProject.description,
  path: efcoreProject.path,
});

export default function EfcoreSqliteConcurrencyPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, extra: openSourceNodes(efcoreProject) })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-16 pt-32 lg:pb-20">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">{efcoreProject.stack}</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.4rem,5vw,4.6rem)] break-words">
            <SoftName name={efcoreProject.name} />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{efcoreProject.description}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
            The call site change is UseSqliteWithConcurrency in place of UseSqlite. Models and LINQ stay as they are.
          </p>
          <ExternalLinks links={efcoreProject.links} tone="light" />
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="stops-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker">SQLite</p>
          <h2 id="stops-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            What it stops
          </h2>
          <PointList items={efcoreStops} />
          <p className="mt-10 max-w-2xl font-mono text-sm leading-relaxed text-body">
            {`options.UseSqliteWithConcurrency("Data Source=app.db");`}
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="works-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker">Mechanism</p>
          <h2 id="works-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            How it works
          </h2>
          <PointList items={efcoreMechanisms} />
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="source-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker">License</p>
          <h2 id="source-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Source and license
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            {efcoreProject.name} is free under the MIT license. We maintain the repository and the NuGet package.
          </p>
          <ExternalLinks links={efcoreProject.links} tone="dark" />
          <p className="mt-12 max-w-xl text-base leading-relaxed text-body">
            {SITE_NAME} is a founder-led software consultancy in Birmingham, Alabama, working with clients nationwide and remote.
          </p>
          <div className="mt-2 flex flex-col items-start">
            <TextLink href={OPEN_SOURCE_PATH}>Open source</TextLink>
            <TextLink href="/about">About the practice</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}
