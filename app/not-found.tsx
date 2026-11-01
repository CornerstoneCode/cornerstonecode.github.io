import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">404</p>
      <h1 className="mt-4 max-w-xl font-serif text-4xl tracking-tight text-ink sm:text-5xl">
        This page is not on the site.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">
        The address may be out of date. The services and contact pages are the useful places to go
        next.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/contact" variant="secondary">
          Start a project
        </ButtonLink>
      </div>
    </Container>
  );
}
