import Image from "next/image";
import { TextLink } from "@/components/brief-link";
import { Breadcrumb } from "@/components/breadcrumb";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { CopyBios } from "@/components/speaking/copy-bios";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import {
  HEADSHOT_PATH,
  SPEAKING_DESCRIPTION,
  SPEAKING_OG,
  SPEAKING_PATH,
  SPEAKING_TITLE,
  showcaseStage,
  showcaseTalks,
  speakerLongBio,
  speakerShortBio,
} from "@/lib/profile";
import { LOCATION, PRINCIPAL_NAME, SESSIONIZE_URL, absoluteUrl } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Speaking", path: SPEAKING_PATH },
];

const sectionHeading = "text-2xl font-medium tracking-tight text-balance sm:text-3xl";

export const metadata = pageMetadata({
  title: SPEAKING_TITLE,
  description: SPEAKING_DESCRIPTION,
  path: SPEAKING_PATH,
  image: SPEAKING_OG,
});

export default function SpeakingPage() {
  return (
    <>
      <JsonLd
        data={pageJsonLd({
          crumbs,
          firm: true,
          extra: [
            {
              "@type": "CollectionPage",
              "@id": absoluteUrl(`${SPEAKING_PATH}#collection`),
              name: SPEAKING_TITLE,
              description: SPEAKING_DESCRIPTION,
              url: absoluteUrl(SPEAKING_PATH),
              image: absoluteUrl(SPEAKING_OG.url),
              about: { "@id": absoluteUrl("/#principal") },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: showcaseTalks.map((talk, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: talk.title,
                  description: talk.abstract,
                })),
              },
            },
          ],
        })}
      />

      <section className="on-ink bg-ink text-bone">
        <Container className="pb-12 pt-28 lg:pb-16 lg:pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Speaking</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-balance">
            Practical talks on production AI, identity, and .NET
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-mist">{showcaseStage}</p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-mist">
            {PRINCIPAL_NAME} speaks from {LOCATION}. The sessions below are the talks listed on Sessionize.
          </p>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="talks-heading">
        <Container className="py-10 lg:py-14">
          <h2 id="talks-heading" className={sectionHeading}>
            Talks
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Each card lists the audience, format, and themes an organizer needs to place the session. Level and duration appear when Sessionize lists them.
          </p>
          <ol className="mt-8 space-y-4">
            {showcaseTalks.map((talk, index) => (
              <li key={talk.title}>
                <article className="card-rule border border-line bg-paper p-5 sm:p-6">
                  <p className="kicker">
                    {String(index + 1).padStart(2, "0")} · {talk.topic}
                  </p>
                  <h3 className="mt-3 text-xl font-medium leading-snug tracking-tight text-balance sm:text-2xl">
                    {talk.title}
                  </h3>
                  <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-pretty text-body">{talk.abstract}</p>
                  <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                    <TalkFact label="Audience" value={talk.audience} />
                    {talk.level ? <TalkFact label="Level" value={talk.level} /> : null}
                    {talk.duration ? <TalkFact label="Duration" value={talk.duration} /> : null}
                    <TalkFact label="Format" value={talk.format} />
                  </dl>
                  <div className="mt-5">
                    <p className="kicker kicker-quiet">Key themes</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {talk.themes.map((theme) => (
                        <li key={theme} className="border border-line bg-bone px-3 py-1.5 text-xs font-medium text-copy">
                          {theme}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-t border-line bg-stone" aria-labelledby="kit-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Organizers</p>
          <h2 id="kit-heading" className={`${sectionHeading} mt-3`}>
            30-second Speaker Kit
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">
            Copy a bio, download the headshot, or write with the event details.
          </p>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Image
                src={HEADSHOT_PATH}
                alt="Mike Gotfryd."
                width={800}
                height={800}
                sizes="(min-width: 1024px) 320px, 100vw"
                className="aspect-square h-auto w-full border border-line object-cover object-top"
              />
              <p className="mt-3">
                <a
                  href={HEADSHOT_PATH}
                  download="mike-gotfryd.webp"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
                >
                  Download headshot
                </a>
              </p>
            </div>
            <div className="lg:col-span-8">
              <CopyBios shortBio={speakerShortBio} longBio={speakerLongBio} />
              <div className="mt-6 border-t border-line pt-5">
                <p className="kicker kicker-quiet">Short bio</p>
                <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-pretty text-copy">{speakerShortBio}</p>
              </div>
              <div className="mt-6 border-t border-line pt-5">
                <p className="kicker kicker-quiet">Long bio</p>
                <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-pretty text-copy">{speakerLongBio}</p>
              </div>
              <div className="mt-6 flex flex-col items-start">
                <a
                  href={SESSIONIZE_URL}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-copy underline decoration-line underline-offset-4 hover:text-bronze hover:decoration-bronze"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Sessionize
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <TextLink href="/contact">Contact</TextLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function TalkFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="kicker kicker-quiet">{label}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-copy">{value}</dd>
    </div>
  );
}
