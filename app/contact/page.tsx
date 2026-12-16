import { Breadcrumb } from "@/components/breadcrumb";
import { ShowcaseContact } from "@/components/contact/showcase-contact";
import { BriefForm } from "@/components/brief-form";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { contactFaqs } from "@/lib/faqs";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";
import { CONVERSATION_CTA, GITHUB_URL, LINKEDIN_URL, LOCATION, PRINCIPAL_NAME, PRINCIPAL_ROLE } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const metadata = pageMetadata({
  title: siteConfig.consultingEnabled ? CONVERSATION_CTA : "Contact",
  description: siteConfig.consultingEnabled
    ? "Tell us what you're working on. If we're not the right fit, we'll say so and point you somewhere better. CornerstoneCode, Birmingham, Alabama."
    : "Contact Mike Gotfryd about open source, speaking, or collaboration. CornerstoneCode, Birmingham, Alabama.",
  path: "/contact",
});

export default function ContactPage() {
  if (!siteConfig.consultingEnabled) return <ShowcaseContact />;
  return <ConsultingContact />;
}

const profiles = [
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: GITHUB_URL, label: "GitHub" },
] as const;

function ConsultingContact() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, firm: true, faqs: contactFaqs })} />
      <section className="on-ink bg-ink text-bone">
        <Container className="grid gap-12 pb-16 pt-32 lg:grid-cols-12 lg:items-end lg:pb-24 lg:pt-40">
          <div className="lg:col-span-7">
            <Breadcrumb items={crumbs} tone="light" />
            <p className="kicker mt-10">Contact</p>
            <h1 className="display mt-6 max-w-3xl text-[clamp(2.7rem,6vw,5.25rem)] text-balance">{CONVERSATION_CTA}</h1>
            <p className="mt-8 max-w-xl text-xl leading-relaxed text-pretty text-mist">
              Tell us what you&apos;re working on. If we&apos;re not the right fit, we&apos;ll say so and point you somewhere better.
            </p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="display text-[clamp(2.2rem,3vw,3rem)]">{PRINCIPAL_NAME}</p>
            <p className="mt-3 text-lg text-mist">{PRINCIPAL_ROLE}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6">
              {profiles.map((profile) => (
                <li key={profile.label}>
                  <a
                    href={profile.href}
                    className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-ash underline-offset-4 hover:decoration-amber"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {profile.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-10 lg:py-14">
          <div className="col-span-12 lg:col-span-4">
            <h2 className="sr-only">How to reach us</h2>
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
            <h2 className="sr-only">Your brief</h2>
            <BriefForm />
          </div>
        </Container>
      </section>
      <section aria-labelledby="faq-heading" className="border-t border-line bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-12 lg:py-16">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Frequently asked questions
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
