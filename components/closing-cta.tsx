import { BriefLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";

export function ClosingCta({
  title,
  body,
  secondary,
}: {
  title: string;
  body?: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="on-ink relative overflow-hidden border-t border-amber-seam bg-ink text-bone" aria-labelledby="close-heading">
      <div aria-hidden="true" className="ink-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="bronze-wash pointer-events-none absolute inset-0" />
      <Container className="relative py-12 lg:py-16">
        <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] text-balance">
          {title}
        </h2>
        {body ? <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-mist">{body}</p> : null}
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <BriefLink />
          {secondary ? <TextLink href={secondary.href} tone="light">{secondary.label}</TextLink> : null}
        </div>
      </Container>
    </section>
  );
}
