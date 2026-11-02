import { Breadcrumb } from "@/components/breadcrumb";
import { BriefForm } from "@/components/brief-form";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { pageJsonLd } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export const metadata = pageMetadata({
  title: "Contact CornerstoneCode",
  description:
    "Contact CornerstoneCode in Birmingham, Alabama to start a brief. The practice serves clients nationwide and remote. Send a name, email, and what you need.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs })} />
      <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
      <div className="col-span-12 lg:col-span-5">
        <Breadcrumb items={crumbs} />
        <p className="meta mt-8">Contact</p>
        <h1 className="mt-4 max-w-xl text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          Contact CornerstoneCode
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
          Start a brief with a name, an email, and what you need. Based in {LOCATION}, serving
          clients nationwide and remote.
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
    </>
  );
}
