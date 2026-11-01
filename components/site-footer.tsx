import Link from "next/link";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { servicePath, services } from "@/lib/services";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-signal bg-navy text-paper">
      <Container className="grid gap-12 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link href="/" className="rounded-md">
            <Logo tone="paper" />
          </Link>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-paper-muted">
            Software consultancy in {LOCATION}. Projects and retainers, led by {PRINCIPAL_NAME}.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-sm font-semibold tracking-wide text-paper">Services</p>
          <ul className="mt-4 space-y-2">
            <li>
              <FooterLink href="/services">Overview</FooterLink>
            </li>
            {services.map((service) => (
              <li key={service.slug}>
                <FooterLink href={servicePath(service.slug)}>{service.name}</FooterLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-sm font-semibold tracking-wide text-paper">Practice</p>
          <ul className="mt-4 space-y-2">
            <li>
              <FooterLink href="/about">About</FooterLink>
            </li>
            <li>
              <FooterLink href="/contact">Start a project</FooterLink>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-11 items-center text-paper-muted underline decoration-transparent underline-offset-4 hover:decoration-current"
              >
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-sm text-paper-muted">
          <p>
            © {year} {SITE_NAME}. {PRINCIPAL_NAME}, principal.
          </p>
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center text-paper-muted underline decoration-transparent underline-offset-4 hover:text-paper hover:decoration-current"
    >
      {children}
    </Link>
  );
}
