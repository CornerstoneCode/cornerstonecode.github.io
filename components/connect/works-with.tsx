import { Container } from "@/components/container";
import { exampleNames, systemCategories, TRADEMARK_NOTE } from "@/lib/systems";

export function WorksWith() {
  return (
    <section id="works-with" aria-labelledby="works-with-heading" className="scroll-mt-24 border-t border-stone bg-bone">
      <Container className="py-14 lg:py-20">
        <h2 id="works-with-heading" className="text-2xl font-medium tracking-tight">
          Works with what you already run
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-body">
          If it has an API, a database, or a file export, we can connect it. A few names, as examples:
        </p>
        <ul className="mt-8 max-w-3xl border-t border-stone">
          {systemCategories.map((category) => (
            <li key={category.id} className="grid gap-1 border-b border-stone py-3 sm:grid-cols-12 sm:gap-6">
              <span className="text-sm font-medium sm:col-span-4">{category.label}</span>
              <span className="text-sm leading-relaxed text-body sm:col-span-8">{exampleNames(category)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-body">{TRADEMARK_NOTE}</p>
      </Container>
    </section>
  );
}
