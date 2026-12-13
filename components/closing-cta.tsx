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
    <section className="bg-amber text-ink" aria-labelledby="close-heading">
      <Container className="py-20 lg:py-28">
        <h2 id="close-heading" className="display max-w-4xl text-[clamp(2.4rem,5vw,4.5rem)] text-balance">
          {title}
        </h2>
        {body ? <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty">{body}</p> : null}
        <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <BriefLink tone="ink" />
          {secondary ? <TextLink href={secondary.href}>{secondary.label}</TextLink> : null}
        </div>
      </Container>
    </section>
  );
}
