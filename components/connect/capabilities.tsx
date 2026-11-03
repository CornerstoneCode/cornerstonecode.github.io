import { Container } from "@/components/container";
import { capabilities } from "@/lib/connect";

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="scroll-mt-24 bg-bone">
      <Container className="py-20 lg:py-32">
        <p className="kicker text-body">Capability</p>
        <h2 id="capabilities-heading" className="display rise-in mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          What we build
        </h2>
        <ol className="mt-16 border-t border-stone">
          {capabilities.map((item, index) => (
            <li key={item.title} className="rise-in border-b border-stone">
              <div className="grid gap-3 py-8 transition-colors duration-200 motion-reduce:transition-none md:grid-cols-12 md:items-baseline md:gap-8 md:py-10 hover:bg-stone/50">
                <p className="kicker text-body md:col-span-1">{String(index + 1).padStart(2, "0")}</p>
                <p className="text-xl font-medium leading-snug tracking-tight md:col-span-11">{item.title}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
