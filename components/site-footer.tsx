import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { Wordmark } from "@/components/mark";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { BIRMINGHAM_PATH, HEYPOCKET_SYNC_PATH, LOCATION, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-ink bg-ink text-bone">
      <Container className="border-t border-bone/15 py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href="/" className="text-bone">
              <Wordmark />
            </Link>
            <p className="display mt-6 max-w-xl text-[clamp(1.8rem,3vw,2.6rem)]">We earn your business one project at a time.</p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-bone/75">
            Senior, US-based. {LOCATION}. Nationwide and remote. Competitive, fair rates, quoted after a free call.
          </p>
        </div>
        <ul className="mt-12 grid gap-2 border-t border-bone/15 pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((pillar) => (
            <li key={pillar.slug}>
              <FooterLink href={pillarPath(pillar.slug)}>{pillar.name}</FooterLink>
            </li>
          ))}
        </ul>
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
            <FooterLink href={HEYPOCKET_SYNC_PATH}>HeyPocket Sync</FooterLink>
          </li>
          <li>
            <FooterLink href="/contact">Book a call</FooterLink>
          </li>
        </ul>
      </Container>
      <div className="border-t border-bone/15">
        <Container className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="kicker text-bone/60">
            © {year} {SITE_NAME}
          </p>
          <ObfuscatedEmail className="inline-flex min-h-11 items-center text-sm text-bone/80 hover:text-bone" />
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="nav-link inline-flex min-h-11 items-center text-base text-bone/80 hover:text-bone">
      {children}
    </Link>
  );
}
