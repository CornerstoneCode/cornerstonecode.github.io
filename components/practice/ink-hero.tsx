import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaLink, TextLink } from "@/components/brief-link";
import type { Crumb } from "@/lib/json-ld";
import { CONTENT_UPDATED, formatContentDate, LOCATION } from "@/lib/site";

export function InkHero({
  crumbs,
  kicker,
  title,
  sub,
  cta,
  ctaHref,
  secondary,
  visualText,
  desktop,
  mobile,
}: {
  crumbs: readonly Crumb[];
  kicker: string;
  title: string;
  sub: string;
  cta: string;
  ctaHref: string;
  secondary?: { href: string; label: string };
  visualText: string;
  desktop: ReactNode;
  mobile: ReactNode;
}) {
  const split = title.indexOf(". ");
  const line1 = split === -1 ? title : title.slice(0, split + 1);
  const line2 = split === -1 ? "" : title.slice(split + 2);
  const updated = formatContentDate();

  return (
    <section className="on-ink relative overflow-x-clip bg-ink text-bone" aria-labelledby="practice-heading">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 38% 24% at 72% 78%, rgba(217,137,59,0.16), transparent 70%), radial-gradient(ellipse 28% 18% at 58% 22%, rgba(255,255,255,0.045), transparent 72%)",
        }}
      />
      <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 pt-28 pb-12 sm:px-8 xl:grid-cols-[minmax(280px,460px)_minmax(0,1fr)] xl:gap-8 xl:px-14 xl:pt-28 xl:pb-6">
        <div>
          <Breadcrumb items={crumbs} tone="light" />
          <p className="mt-8 font-mono text-[12px] tracking-[0.1em] text-bone/70 uppercase">{kicker}</p>
          <h1 id="practice-heading" className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2.45rem,4.3vw,3.875rem)] leading-[0.95] font-medium tracking-[-0.04em]">
            {line1}
            {line2 ? (
              <>
                <br />
                {line2}
              </>
            ) : null}
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-bone">{sub}</p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <CtaLink href={ctaHref}>{cta}</CtaLink>
            {secondary ? (
              <TextLink href={secondary.href} tone="light">
                {secondary.label}
              </TextLink>
            ) : null}
          </div>
          <p className="mt-8 font-mono text-[12px] tracking-[0.1em] text-bone/60 uppercase">
            <time dateTime={CONTENT_UPDATED}>Last updated {updated}</time>
            <span aria-hidden="true"> · </span>
            {LOCATION}
          </p>
        </div>
        <div>
          <div className="hidden xl:block" aria-hidden="true">
            {desktop}
          </div>
          <div className="xl:hidden" aria-hidden="true">
            {mobile}
          </div>
          <p className="sr-only">{visualText}</p>
        </div>
      </div>
    </section>
  );
}
