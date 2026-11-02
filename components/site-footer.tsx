import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Wordmark } from "@/components/mark";
import { pillars } from "@/lib/services";
import { pillarCode, pillarPath } from "@/lib/slugs";
import { BIRMINGHAM_PATH, CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink bg-ink text-bone">
      <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-14">
        <div className="col-span-12 md:col-span-4">
          <Link href="/" className="text-bone">
            <Wordmark />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/80">
            Software consultancy in {LOCATION}, serving the metro and clients nationwide and remote. {PRINCIPAL_NAME}, principal.
          </p>
        </div>
        <div className="col-span-6 md:col-span-4">
          <p className="kicker text-bone/70">Practices</p>
          <ul className="mt-4">
            {pillars.map((pillar) => (
              <li key={pillar.slug}>
                <FooterLink href={pillarPath(pillar.slug)}>
                  {pillarCode(pillar.slug)} {pillar.name}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-6 md:col-span-4">
          <p className="kicker text-bone/70">Practice</p>
          <ul className="mt-4">
            <li>
              <FooterLink href="/services">All services</FooterLink>
            </li>
            <li>
              <FooterLink href="/offers">Starter offers</FooterLink>
            </li>
            <li>
              <FooterLink href="/#how-we-work">How we work</FooterLink>
            </li>
            <li>
              <FooterLink href={BIRMINGHAM_PATH}>Birmingham</FooterLink>
            </li>
            <li>
              <FooterLink href="/about">About</FooterLink>
            </li>
            <li>
              <FooterLink href="/contact">Book a 30-minute call</FooterLink>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-sm text-bone/80 hover:text-bone">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-bone/15">
        <Container className="py-4">
          <p className="kicker text-bone/70">
            © {year} {SITE_NAME}
          </p>
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center text-sm text-bone/80 hover:text-bone">
      {children}
    </Link>
  );
}
