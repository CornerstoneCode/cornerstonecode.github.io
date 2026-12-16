import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { BriefLink } from "@/components/brief-link";
import { ClosingCta } from "@/components/closing-cta";
import { PracticeValue } from "@/components/practice-value";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { birminghamPlaceNode, pageJsonLd } from "@/lib/json-ld";
import { birminghamStill } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { leadPractice, practiceGroups } from "@/lib/practices";
import { BIRMINGHAM_PATH, METRO_CITIES, PRINCIPAL_NAME, REACH_CITIES } from "@/lib/site";
import { consultingIndexParams, siteConfig } from "@/lib/site-config";
import type { Faq } from "@/lib/faqs";

type ConsultingIndexProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  return consultingIndexParams();
}

export const dynamic = "force-static";

export const dynamicParams = false;

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Birmingham software consulting", path: BIRMINGHAM_PATH },
];

const localFaqs: readonly Faq[] = [
  {
    question: "Do you only work in Birmingham?",
    answer:
      "No. The practice is based in Birmingham, Alabama. We meet in the metro when that helps, and we work remote with clients elsewhere in the country. Location does not decide the fit.",
  },
  {
    question: "Which cities around Birmingham do you meet in?",
    answer: `Birmingham, and across ${METRO_CITIES.join(", ")}. ${REACH_CITIES.join(" and ")} are within reach for an on-site working session. There is no second office.`,
  },
  {
    question: "What kind of software work shows up around here?",
    answer:
      "Often an older line-of-business application next to newer SaaS: an ERP, a CRM, a store, payroll, or a project system. The useful work is the gap between those systems, or an older application that still runs the work. That is a pattern, not a client list.",
  },
  {
    question: "How do we start?",
    answer:
      "Start a conversation with Mike Gotfryd. If a fixed-fee first step is the right move, the conversation names which one. If the project does not make sense, you hear that, and you keep the notes.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  if (!siteConfig.consultingEnabled) {
    return { robots: { index: false, follow: false } };
  }
  return pageMetadata({
    title: "Birmingham Software Consulting",
    description:
      "Software consulting based in Birmingham, Alabama. Meetings across Hoover, Vestavia Hills, Homewood, Mountain Brook, Trussville, and Pelham, with reach to Tuscaloosa and Huntsville. Nationwide and remote.",
    path: BIRMINGHAM_PATH,
  });
}

export default async function BirminghamPage({ params }: ConsultingIndexProps) {
  if (!siteConfig.consultingEnabled) notFound();
  const { slug } = await params;
  if (slug && slug.length > 0) notFound();
  return (
    <>
      <JsonLd data={pageJsonLd({ crumbs, faqs: localFaqs, extra: [birminghamPlaceNode()] })} />
      <section className="on-ink relative flex min-h-[72svh] items-end text-bone">
        <Image src={birminghamStill.src} alt={birminghamStill.alt} fill priority sizes="100vw" className="object-cover" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/25" />
        <Container className="relative pb-12 pt-32 lg:pb-16">
          <Breadcrumb items={crumbs} tone="light" />
          <p className="kicker mt-8">Birmingham, Alabama</p>
          <h1 className="display mt-4 max-w-4xl text-[clamp(2.6rem,6vw,5.25rem)]">Software consulting based in Birmingham.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">
            {PRINCIPAL_NAME}&apos;s practice meets across the metro and works with clients nationwide. The work is the software you run, the systems that do not agree, and the applications that are getting old.
          </p>
          <div className="mt-8">
            <BriefLink />
          </div>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="metro-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">Metro</p>
          <h2 id="metro-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            In the room when it helps
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            We meet in Birmingham and across the cities below. {REACH_CITIES.join(" and ")} are a drive for a working session, not a second office. If you are somewhere else, the work is remote.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["Birmingham", ...METRO_CITIES, ...REACH_CITIES].map((city) => (
              <li key={city} className="border border-line bg-paper px-3 py-2 text-sm">
                {city}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <PracticeValue tone="ink" />

      <section className="border-y border-line bg-stone text-copy" aria-labelledby="local-work-heading">
        <Container className="py-10 lg:py-14">
          <p className="kicker">The work</p>
          <h2 id="local-work-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
            An old application, and the SaaS next to it
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">
            Companies in this region often run an older line-of-business application beside newer products: ERP, CRM, commerce, payroll, or project systems. The useful work is the gap between them, or the older application that still runs the operation. That description is a pattern we see. It is not a list of clients.
          </p>
          <ul className="mt-10 border-t border-line">
            {practiceGroups.map((group) => (
              <li key={group.id} className="border-b border-line py-5">
                <div className="grid gap-2 md:grid-cols-12">
                  <span className="font-medium md:col-span-3">
                    <Link href={group.links[0]?.href ?? "/services"} className="underline decoration-transparent underline-offset-4 hover:text-bronze hover:decoration-bronze">
                      {group.title}
                    </Link>
                  </span>
                  <span className="text-base leading-relaxed text-body md:col-span-9">
                    {group.summary}{" "}
                    {group.links
                      .filter((link) => link.label !== group.title)
                      .map((link) => (
                        <Link key={link.href} href={link.href} className="mr-3 font-semibold text-bronze underline decoration-bronze/40 underline-offset-4 hover:text-bronze-hover">
                          {link.label}
                        </Link>
                      ))}
                  </span>
                </div>
              </li>
            ))}
            <li className="border-b border-line py-5">
              <div className="grid gap-2 md:grid-cols-12">
                <span className="font-medium md:col-span-3">
                  <Link href={leadPractice.href} className="underline decoration-transparent underline-offset-4 hover:text-bronze hover:decoration-bronze">
                    {leadPractice.title}
                  </Link>
                </span>
                <span className="text-base leading-relaxed text-body md:col-span-9">{leadPractice.summary}</span>
              </div>
            </li>
          </ul>
        </Container>
      </section>

      <section className="bg-bone" aria-labelledby="local-faq-heading">
        <Container className="grid grid-cols-12 gap-x-6 gap-y-8 py-10 lg:py-14">
          <div className="col-span-12 lg:col-span-4">
            <p className="kicker">Questions</p>
            <h2 id="local-faq-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.5rem)]">
              Working from Birmingham
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-8">
            <FaqList items={localFaqs} />
          </div>
        </Container>
      </section>

      <ClosingCta
        title="Book the call. We can meet here, or not."
        body="Thirty minutes is enough to tell whether a fixed-fee first step is worth it. If it is not, you will hear that."
        secondary={{ href: "/offers", label: "See the starter offers" }}
      />
    </>
  );
}
