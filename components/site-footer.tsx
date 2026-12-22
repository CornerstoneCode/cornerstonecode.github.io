import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { Wordmark } from "@/components/mark";
import { ProfileLinks } from "@/components/profile-links";
import { SoftName } from "@/components/soft-name";
import { openSourceProjects } from "@/lib/open-source";
import { leadPractice, practiceGroups } from "@/lib/practices";
import { siteConfig } from "@/lib/site-config";
import { BIRMINGHAM_PATH, CONVERSATION_CTA, LOCATION, OPEN_SOURCE_PATH, PRINCIPAL_NAME, SITE_NAME } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  if (!siteConfig.consultingEnabled) return <ShowcaseFooter year={year} />;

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
        <div className="mt-12 grid gap-10 border-t border-ink-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {practiceGroups.map((group) => {
            const primary = group.links[0];
            const extras = group.links.filter((link) => link.label !== group.title);
            return (
              <div key={group.id} className="min-w-0">
                {primary ? (
                  <Link href={primary.href} className="nav-link inline-flex min-h-11 items-center text-lg font-medium text-bone hover:text-amber">
                    {group.title}
                  </Link>
                ) : (
                  <p className="text-lg font-medium text-bone">{group.title}</p>
                )}
                {extras.length > 0 ? (
                  <ul className="mt-2">
                    {extras.map((link) => (
                      <li key={link.href} className="min-w-0">
                        <FooterLink href={link.href}>
                          <SoftName name={link.label} />
                        </FooterLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            );
          })}
        </div>
        <p className="mt-8 border-t border-ink-line pt-4 text-base leading-relaxed text-mist">
          <FooterLink href={leadPractice.href}>{leadPractice.title}</FooterLink>
          <span className="block max-w-xl">{leadPractice.summary}</span>
        </p>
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
            <FooterLink href="/speaking">Speaking</FooterLink>
          </li>
          <li>
            <FooterLink href="/about">About</FooterLink>
          </li>
          <li>
            <FooterLink href="/contact">{CONVERSATION_CTA}</FooterLink>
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

function ShowcaseFooter({ year }: { year: number }) {
  return (
    <footer className="on-ink border-t border-ink-line bg-raised text-bone">
      <Container className="py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link href="/" className="text-bone">
              <Wordmark />
            </Link>
            <p className="mt-6 max-w-xl text-2xl font-medium tracking-tight text-balance">I publish my open source work as {SITE_NAME} on GitHub.</p>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist">{LOCATION}</p>
        </div>
        <div className="mt-12 grid gap-10 border-t border-ink-line pt-8 sm:grid-cols-2">
          <div>
            <p className="text-lg font-medium text-bone">Selected work</p>
            <FooterLink href="/work/market-intelligence">Construction Market Intelligence</FooterLink>
            <FooterLink href="/work/agent-control-plane">Agentry / Keel</FooterLink>
            <Link href={OPEN_SOURCE_PATH} className="nav-link mt-4 inline-flex min-h-11 items-center text-lg font-medium text-bone hover:text-amber">
              Open source
            </Link>
            <ul className="mt-2">
              {openSourceProjects.map((project) => (
                <li key={project.path}>
                  <FooterLink href={project.path}>
                    <SoftName name={project.name} />
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-lg font-medium text-bone">Elsewhere</p>
            <ProfileLinks tone="light" layout="stack" />
            <ul className="mt-2">
              <li>
                <FooterLink href="/speaking">Speaking</FooterLink>
              </li>
              <li>
                <FooterLink href="/about">About</FooterLink>
              </li>
              <li>
                <FooterLink href="/contact">Contact</FooterLink>
              </li>
            </ul>
          </div>
        </div>
      </Container>
      <div className="border-t border-ink-line">
        <Container className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="kicker kicker-quiet">
            © {year} {PRINCIPAL_NAME}
          </p>
          <ObfuscatedEmail className="inline-flex min-h-11 items-center text-sm text-mist hover:text-bone" />
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="nav-link block min-h-11 max-w-full break-words py-2.5 text-base text-mist hover:text-bone">
      {children}
    </Link>
  );
}
