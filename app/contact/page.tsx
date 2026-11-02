import { BriefForm } from "@/components/brief-form";
import { Container } from "@/components/container";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Start a brief with CornerstoneCode. Name, email, and what you need.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
      <div className="col-span-12 lg:col-span-5">
        <p className="meta">Contact</p>
        <h1 className="mt-4 text-[clamp(3.25rem,7vw,6rem)] font-medium leading-[0.9] tracking-[-0.05em]">
          Start a brief.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Name, email, and what you need. A few sentences is enough.
        </p>
        <dl className="mt-10 border-t border-line">
          <div className="border-b border-line py-4">
            <dt className="meta">Email</dt>
            <dd className="mt-2">
              <a className="text-text underline decoration-line underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </dd>
          </div>
          <div className="border-b border-line py-4">
            <dt className="meta">Principal</dt>
            <dd className="mt-2 text-text">{PRINCIPAL_NAME}</dd>
          </div>
          <div className="border-b border-line py-4">
            <dt className="meta">Based in</dt>
            <dd className="mt-2 text-text">{LOCATION}</dd>
          </div>
        </dl>
      </div>
      <div className="col-span-12 lg:col-span-6 lg:col-start-7">
        <h2 className="sr-only">Brief</h2>
        <BriefForm email={CONTACT_EMAIL} />
      </div>
    </Container>
  );
}
