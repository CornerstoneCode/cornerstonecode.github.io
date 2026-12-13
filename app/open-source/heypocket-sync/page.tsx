import Image from "next/image";
import { Breadcrumb } from "@/components/breadcrumb";
import { TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { heypocketSyncNodes, pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import {
  HEYPOCKET_SYNC_DESCRIPTION,
  HEYPOCKET_SYNC_TITLE,
  heypocketCrumb,
  heypocketLinks,
  heypocketShots,
  heypocketWrites,
} from "@/lib/open-source";
import { HEYPOCKET_SYNC_PATH, SITE_NAME } from "@/lib/site";

const crumbs = [{ name: "Home", path: "/" }, heypocketCrumb];

export const metadata = pageMetadata({
  title: HEYPOCKET_SYNC_TITLE,
  description: HEYPOCKET_SYNC_DESCRIPTION,
  path: HEYPOCKET_SYNC_PATH,
});

export default function HeyPocketSyncPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, extra: heypocketSyncNodes() })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="pb-16 pt-32 lg:pb-20">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/70">Open source</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.8rem,6vw,5.5rem)]">{HEYPOCKET_SYNC_TITLE}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-bone/90">{HEYPOCKET_SYNC_DESCRIPTION}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-bone/80">
            The files are ordinary Markdown in the local vault. They link, search, and show up in graph view with the rest of the library.
          </p>
          <LinkList tone="light" />
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="writes-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">Vault</p>
          <h2 id="writes-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            What lands in the vault
          </h2>
          <ul className="mt-12 border-t border-stone">
            {heypocketWrites.map((item) => (
              <li key={item.label} className="grid grid-cols-12 gap-x-6 gap-y-2 border-b border-stone py-6">
                <h3 className="col-span-12 text-base font-semibold text-ink md:col-span-3">{item.label}</h3>
                <p className="col-span-12 text-base leading-relaxed text-body md:col-span-8">{item.detail}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="shots-heading">
        <Container className="pb-16 lg:pb-24">
          <p className="kicker text-body">Screenshots</p>
          <h2 id="shots-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            In the vault
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">These screenshots use sample vault data.</p>
          <div className="mt-12 border-t border-stone">
            {heypocketShots.map((shot) => (
              <figure key={shot.src} className="grid grid-cols-12 gap-x-6 gap-y-4 border-b border-stone py-10">
                <div className="col-span-12 overflow-hidden border border-stone bg-ink lg:col-span-8">
                  {/* Original pixels, so interface text stays sharp. */}
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    unoptimized
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="col-span-12 lg:col-span-4">
                  <p className="kicker text-body">{shot.label}</p>
                  <p className="mt-3 text-base leading-relaxed text-body">{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-stone bg-bone" aria-labelledby="source-heading">
        <Container className="py-16 lg:py-24">
          <p className="kicker text-body">License</p>
          <h2 id="source-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            Source and license
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            {HEYPOCKET_SYNC_TITLE} is free under the MIT license. We maintain the repository, the project site, and the listing in the Obsidian community plugin directory.
          </p>
          <LinkList tone="dark" />
          <p className="mt-12 max-w-xl text-base leading-relaxed text-body">
            {SITE_NAME} is a founder-led software consultancy in Birmingham, Alabama, working with clients nationwide and remote.
          </p>
          <div className="mt-2">
            <TextLink href="/about">About the practice</TextLink>
          </div>
        </Container>
      </section>
    </>
  );
}

function LinkList({ tone }: { tone: "light" | "dark" }) {
  const color =
    tone === "light"
      ? "text-bone decoration-bone/40 hover:decoration-amber"
      : "text-ink decoration-stone hover:decoration-amber";
  return (
    <ul className="mt-8 max-w-xl">
      {heypocketLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className={`block min-h-11 py-2 text-sm font-semibold leading-snug underline underline-offset-4 ${color}`}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
