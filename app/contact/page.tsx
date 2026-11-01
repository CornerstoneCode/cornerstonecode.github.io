import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/page-header";
import { pageMetadata } from "@/lib/metadata";
import { services } from "@/lib/services";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with CornerstoneCode. Tell us your name, company, and which pillar fits: Build, Connect, Modernize, or Lead.",
  path: "/contact",
});

const pillars = [
  ...services.map((service) => ({ value: service.slug, label: service.name })),
  { value: "not-sure", label: "Not sure yet" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start a project"
        lede="Tell us what you are trying to do. A short note is enough — which pillar is closest, and what is in the way."
      />
      <section aria-labelledby="contact-form-heading" className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="contact-form-heading" className="sr-only">
              Project inquiry
            </h2>
            <ContactForm email={CONTACT_EMAIL} pillars={pillars} />
          </div>
          <aside className="h-fit border border-line bg-raised p-6 sm:p-8 lg:col-span-5">
            <h2 className="font-serif text-2xl text-ink">Direct</h2>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-sm text-slate">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-accent underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Principal</dt>
                <dd className="mt-1 font-semibold text-ink">{PRINCIPAL_NAME}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Based in</dt>
                <dd className="mt-1 font-semibold text-ink">{LOCATION}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-slate">
              There is no hosted form behind this page yet. Use the form to open your email app, or
              write to the address above.
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
