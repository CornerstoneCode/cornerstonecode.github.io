import Image from "next/image";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefForm } from "@/components/brief-form";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { pageJsonLd } from "@/lib/json-ld";
import { cornerstoneStill } from "@/lib/media";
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
      <section className="on-ink relative flex min-h-[52svh] items-end text-bone">
        <Image src={cornerstoneStill.src} alt={cornerstoneStill.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
        <Container className="relative pb-12 pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/70">Contact</p>
          <h1 className="display mt-4 max-w-3xl text-[clamp(2.8rem,6vw,5rem)]">Contact CornerstoneCode</h1>
        </Container>
      </section>
      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-body">
              Start a project with a name, an email, and what you need. Based in {LOCATION}, serving clients nationwide and remote.
            </p>
            <dl className="mt-10 border-t border-stone">
              <div className="border-b border-stone py-4">
                <dt className="kicker text-body">Email</dt>
                <dd className="mt-2">
                  <a className="text-ink underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </dd>
              </div>
              <div className="border-b border-stone py-4">
                <dt className="kicker text-body">Principal</dt>
                <dd className="mt-2 text-ink">{PRINCIPAL_NAME}</dd>
              </div>
              <div className="border-b border-stone py-4">
                <dt className="kicker text-body">Based in</dt>
                <dd className="mt-2 text-ink">{LOCATION}</dd>
              </div>
            </dl>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <h2 className="sr-only">Project brief</h2>
            <BriefForm email={CONTACT_EMAIL} />
          </div>
        </Container>
      </section>
    </>
  );
}
