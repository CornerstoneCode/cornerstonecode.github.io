import { Container } from "@/components/container";
import { buildPractices } from "@/lib/build";

export function BuiltSection() {
  return (
    <section id="how-its-built" aria-labelledby="built-heading" className="scroll-mt-24 bg-bone">
      <Container className="py-20 lg:py-28">
        <p className="kicker text-body">Practice</p>
        <h2 id="built-heading" className="display rise-in mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          How it is built
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">Mike Gotfryd scopes the work and builds it.</p>
        <ul className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {buildPractices.map((item) => (
            <li key={item.title} className="rise-in border-t border-stone pt-5">
              <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
              <p className="mt-3 max-w-sm text-base leading-relaxed text-body">{item.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
