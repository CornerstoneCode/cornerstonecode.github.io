import { BriefLink, TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";

export function ClosingCta({
  title,
  body,
  secondary,
}: {
  title: string;
  body: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="bg-amber text-ink" aria-labelledby="close-heading">
      <Container className="py-16 lg:py-24">
        <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)]">
          {title}
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">{body}</p>
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <BriefLink tone="ink" />
          {secondary ? <TextLink href={secondary.href}>{secondary.label}</TextLink> : null}
        </div>
      </Container>
    </section>
  );
}
