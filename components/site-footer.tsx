import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { Wordmark } from "@/components/mark";
import { openSourceProjects } from "@/lib/open-source";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { BIRMINGHAM_PATH, LOCATION, OPEN_SOURCE_PATH, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink border-t border-ink-line bg-raised text-bone">
      <Container className="py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href="/" className="text-bone">
              <Wordmark />
            </Link>
            <p className="display mt-6 max-w-xl text-[clamp(1.8rem,3vw,2.6rem)]">We earn your business one project at a time.</p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist">
            A senior-led firm in {LOCATION}, working with companies across the country.
          </p>
        </div>
        <div className="mt-12 grid gap-10 border-t border-ink-line pt-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="kicker kicker-quiet">Practices</p>
            <ul className="mt-2 grid sm:grid-cols-2">
              {pillars.map((pillar) => (
                <li key={pillar.slug}>
                  <FooterLink href={pillarPath(pillar.slug)}>{pillar.name}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <p className="kicker kicker-quiet">Open source</p>
            <ul className="mt-2">
              <li>
                <FooterLink href={OPEN_SOURCE_PATH}>Open Source</FooterLink>
              </li>
              {openSourceProjects.map((project) => (
                <li key={project.path}>
                  <FooterLink href={project.path}>{project.navLabel}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6">
          <li>
            <FooterLink href="/offers">Offers</FooterLink>
          </li>
          <li>
            <FooterLink href="/services">Services</FooterLink>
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
            <FooterLink href="/contact">Book a call</FooterLink>
          </li>
        </ul>
      </Container>
      <div className="border-t border-ink-line">
        <Container className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="kicker kicker-quiet">
            © {year} {SITE_NAME}
          </p>
          <ObfuscatedEmail className="inline-flex min-h-11 items-center text-sm text-mist hover:text-bone" />
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="nav-link inline-flex min-h-11 items-center text-base text-mist hover:text-bone">
      {children}
    </Link>
  );
}
