import Image from "next/image";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefForm } from "@/components/brief-form";
import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { pageJsonLd } from "@/lib/json-ld";
import { cornerstoneStill } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { briefPrefill, systemsFromParam } from "@/lib/quote";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME } from "@/lib/site";

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Book a call", path: "/contact" },
];

export const metadata = pageMetadata({
  title: "Book a 30-minute call",
  description:
    "Book a 30-minute call with Mike Gotfryd at CornerstoneCode in Birmingham, Alabama. The form opens your email app. Clients nationwide and remote.",
  path: "/contact",
});

type ContactPageProps = {
  searchParams: Promise<{ intent?: string | string[]; system?: string | string[] }>;
};

function firstParam(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialNeed = briefPrefill(firstParam(params.intent), systemsFromParam(params.system));
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs })} />
      <section className="on-ink relative flex min-h-[52svh] items-end text-bone">
        <Image src={cornerstoneStill.src} alt={cornerstoneStill.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
        <Container className="relative pb-12 pt-32">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8 text-bone/70">Contact</p>
          <h1 className="display mt-4 max-w-3xl text-[clamp(2.8rem,6vw,5rem)]">Book a 30-minute call</h1>
        </Container>
      </section>
      <section className="bg-bone">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-12 py-16 lg:py-24">
          <div className="col-span-12 lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-body">
              Thirty minutes with {PRINCIPAL_NAME}. Bring the systems, the application, or the decision. The form opens an email. Nothing is sent from this website. If it is not a fit, you will hear that.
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
            <h2 className="sr-only">Request the call</h2>
            <BriefForm email={CONTACT_EMAIL} initialNeed={initialNeed} />
          </div>
        </Container>
      </section>
    </>
  );
}
