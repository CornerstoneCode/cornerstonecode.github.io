import Link from "next/link";
import { Container } from "@/components/container";
import { GITHUB_URL, LINKEDIN_URL, PRINCIPAL_NAME, PRINCIPAL_ROLE } from "@/lib/site";

export const LED_BY_BIO =
  "CornerstoneCode is led by Mike Gotfryd, Founder & Principal. Mike has spent more than a decade leading enterprise software, much of it in construction and field operations, including an engineering organization of sixteen and a production agent platform. He leads every engagement and is accountable for the result.";

const links = [
  { href: "/about", label: "About", external: false },
  { href: GITHUB_URL, label: "GitHub", external: true },
  { href: LINKEDIN_URL, label: "LinkedIn", external: true },
  { href: "/contact", label: "Book a 30-minute call", external: false },
] as const;

export function LedBy() {
  return (
    <section className="on-ink bg-ink text-bone" aria-labelledby="led-by-heading">
      <Container className="grid gap-12 py-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-28">
        <div className="lg:col-span-5">
          <p className="kicker text-amber">Led by</p>
          <p id="led-by-heading" className="display mt-6 text-[clamp(3.2rem,6vw,5.5rem)] text-balance">
            {PRINCIPAL_NAME}
          </p>
          <p className="mt-5 text-lg text-bone/75">{PRINCIPAL_ROLE}</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-lg leading-relaxed text-pretty text-bone/90">{LED_BY_BIO}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-1">
            {links.map((link) => (
              <li key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-bone/30 underline-offset-4 hover:decoration-amber"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-semibold underline decoration-bone/30 underline-offset-4 hover:decoration-amber"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
