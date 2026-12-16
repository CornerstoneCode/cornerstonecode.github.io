import { Breadcrumb } from "@/components/breadcrumb";
import { BriefForm } from "@/components/brief-form";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { ProfileLinks } from "@/components/profile-links";
import type { Faq } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { GITHUB_URL, LOCATION, PRINCIPAL_NAME, PRINCIPAL_ROLE } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

const contactFaqs: readonly Faq[] = [
  {
    question: "What is this note for?",
    answer:
      "Open source, speaking, or collaboration. Name the project or the event if there is one. The message goes to Mike Gotfryd.",
  },
  {
    question: "Where is Mike based?",
    answer: `${PRINCIPAL_NAME} is based in ${LOCATION}.`,
  },
  {
    question: "Where is the source?",
    answer: `The repositories are in the CornerstoneCode organization on GitHub: ${GITHUB_URL}.`,
  },
];

export function ShowcaseContact() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true, faqs: contactFaqs })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="grid gap-12 pb-16 pt-32 lg:grid-cols-12 lg:items-end lg:pb-24 lg:pt-40">
          <div className="lg:col-span-7">
            <Breadcrumb items={crumbs} tone="light" />
            <p className="kicker mt-10">Contact</p>
            <h1 className="display mt-6 max-w-3xl text-[clamp(2.7rem,6vw,5.25rem)] text-balance">Contact</h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-pretty text-mist">
              A note about open source, speaking, or collaboration.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="display text-[clamp(2.2rem,3vw,3rem)]">{PRINCIPAL_NAME}</p>
            <p className="mt-3 text-lg text-mist">{PRINCIPAL_ROLE}</p>
            <p className="mt-2 text-base text-mist">{LOCATION}</p>
            <div className="mt-4">
              <ProfileLinks tone="light" layout="stack" />
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-10 lg:py-14">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="sr-only">How to reach Mike</h2>
            <dl className="border-t border-line">
              <div className="border-b border-line py-4">
                <dt className="kicker kicker-quiet">Email</dt>
                <dd className="mt-2">
                  <ObfuscatedEmail className="text-copy underline decoration-line underline-offset-4 hover:decoration-bronze" />
                </dd>
              </div>
              <div className="border-b border-line py-4">
                <dt className="kicker kicker-quiet">Based in</dt>
                <dd className="mt-2 text-copy">{LOCATION}</dd>
              </div>
            </dl>
          </div>
          <div className="col-span-12 lg:col-span-7 lg:col-start-6">
            <h2 className="sr-only">Message</h2>
            <BriefForm />
          </div>
        </Container>
      </section>
      <section aria-labelledby="faq-heading" className="border-t border-line bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-12 lg:py-16">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Before you write
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={contactFaqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
