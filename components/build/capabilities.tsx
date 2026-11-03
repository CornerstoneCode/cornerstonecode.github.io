import { Container } from "@/components/container";
import { buildCapabilities } from "@/lib/build";

export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="scroll-mt-24 bg-bone">
      <Container className="py-20 lg:py-32">
        <p className="kicker text-body">Capability</p>
        <h2 id="capabilities-heading" className="display rise-in mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          What we build
        </h2>
        <ul className="mt-16 grid border-t border-stone md:grid-cols-2 md:border-l">
          {buildCapabilities.map((item, index) => (
            <li key={item.title} className="rise-in border-b border-stone md:border-r">
              <div className="py-8 transition-colors duration-200 motion-reduce:transition-none md:px-8 md:py-10 lg:px-10 hover:bg-stone/40">
                <p className="kicker text-body">{String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-5 text-2xl font-medium tracking-tight">{item.title}</h3>
                <p className="mt-3 max-w-sm text-base leading-relaxed text-body">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
