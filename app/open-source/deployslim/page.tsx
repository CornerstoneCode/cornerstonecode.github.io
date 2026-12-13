import { TextLink } from "@/components/brief-link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { ExternalLinks } from "@/components/external-links";
import { JsonLd } from "@/components/json-ld";
import { PointList } from "@/components/point-list";
import { openSourceNodes, pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { deployslimAssets, deployslimProject, deployslimRuns, openSourceCrumb } from "@/lib/open-source";
import { OPEN_SOURCE_PATH, SITE_NAME } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  openSourceCrumb,
  { name: deployslimProject.crumb, path: deployslimProject.path },
];

export const metadata = pageMetadata({
  title: deployslimProject.name,
  description: deployslimProject.description,
  path: deployslimProject.path,
});

export default function DeploySlimPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, extra: openSourceNodes(deployslimProject) })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-16 pt-32 lg:pb-20">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">{deployslimProject.stack}</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)]">{deployslimProject.name}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{deployslimProject.description}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
            The action runs in GitHub Actions after the site is built and before the files are published. Originals stay in place. Brotli and Gzip copies sit beside them.
          </p>
          <ExternalLinks links={deployslimProject.links} tone="light" />
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="assets-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Assets</p>
          <h2 id="assets-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            What it compresses
          </h2>
          <PointList items={deployslimAssets} />
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="runs-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Build</p>
          <h2 id="runs-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Where it runs
          </h2>
          <PointList items={deployslimRuns} />
        </Container>
      </section>

      <section className="border-t border-line bg-bone" aria-labelledby="source-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">License</p>
          <h2 id="source-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Source and license
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            {deployslimProject.name} is free under the MIT license. We maintain the action in the CornerstoneCode GitHub organization.
          </p>
          <ExternalLinks links={deployslimProject.links} tone="dark" />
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
