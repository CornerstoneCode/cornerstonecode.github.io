import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";

export function CtaBand({
  title,
  lede,
}: {
  title: string;
  lede: string;
}) {
  return (
    <section aria-labelledby="closing-cta" className="pb-20 sm:pb-24">
      <Container>
        <div className="rounded-2xl border border-line bg-raised px-6 py-12 sm:px-12 sm:py-14">
          <h2
            id="closing-cta"
            className="max-w-2xl font-serif text-3xl tracking-tight text-ink sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate">{lede}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
