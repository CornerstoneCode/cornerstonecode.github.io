import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { Wordmark } from "@/components/mark";
import { serviceCode, servicePath, services } from "@/lib/services";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink bg-ink text-bone">
      <Container className="grid grid-cols-12 gap-x-6 gap-y-10 py-14">
        <div className="col-span-12 md:col-span-5">
          <Link href="/" className="text-bone">
            <Wordmark />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/75">
            Software consultancy in {LOCATION}, serving clients nationwide and remote. {PRINCIPAL_NAME}, principal.
          </p>
        </div>
        <div className="col-span-6 md:col-span-3">
          <p className="kicker text-bone/60">Services</p>
          <ul className="mt-4">
            <li>
              <FooterLink href="/services">Overview</FooterLink>
            </li>
            {services.map((service) => (
              <li key={service.slug}>
                <FooterLink href={servicePath(service.slug)}>
                  {serviceCode(service.slug)} {service.name}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-6 md:col-span-4">
          <p className="kicker text-bone/60">Practice</p>
          <ul className="mt-4">
            <li>
              <FooterLink href="/about">About</FooterLink>
            </li>
            <li>
              <FooterLink href="/contact">Start a project</FooterLink>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center text-sm text-bone/75 hover:text-bone">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-bone/15">
        <Container className="py-4">
          <p className="kicker text-bone/60">
            © {year} {SITE_NAME}
          </p>
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center text-sm text-bone/75 hover:text-bone">
      {children}
    </Link>
  );
}
