"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/container";
import { engagementSteps, RETAINER_NOTE } from "@/lib/site";

export function EngagementPath() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const nodes = items.current.filter((node): node is HTMLLIElement => node !== null);
    if (nodes.length === 0) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) {
          return;
        }
        const index = nodes.indexOf(visible.target as HTMLLIElement);
        if (index >= 0) {
          setActive(index);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.25, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const current = engagementSteps[active] ?? engagementSteps[0];

  return (
    <section id="how-we-work" aria-labelledby="engage-heading" className="on-ink scroll-mt-24 bg-ink text-bone">
      <Container className="grid grid-cols-12 gap-x-6 py-16 lg:py-8">
        <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-4 lg:self-start lg:py-16">
          <p className="kicker text-bone/70">Engagement</p>
          <h2 id="engage-heading" className="display mt-4 text-[clamp(2.2rem,4vw,3.75rem)]">
            How an engagement works
          </h2>
          <div aria-hidden="true">
            <p className="kicker mt-8 text-amber">{String(active + 1).padStart(2, "0")}</p>
            <p className="mt-3 text-2xl font-medium tracking-tight">{current?.title}</p>
          </div>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-bone/80">{RETAINER_NOTE}</p>
        </div>
        <ol className="col-span-12 lg:col-span-8">
          {engagementSteps.map((step, index) => (
            <li
              key={step.title}
              ref={(node) => {
                items.current[index] = node;
              }}
              aria-current={index === active ? "step" : undefined}
              className={`flex min-h-[42vh] flex-col justify-center border-t border-bone/15 py-10 motion-safe:transition-opacity motion-safe:duration-300 lg:min-h-[58vh] ${index === active ? "opacity-100" : "opacity-80"}`}
            >
              <span className="kicker text-amber">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-2xl font-medium tracking-tight">{step.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-bone/80">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
