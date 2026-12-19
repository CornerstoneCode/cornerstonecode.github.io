import Link from "next/link";
import { AgentShot } from "@/components/agent-shot";
import { MarketShot } from "@/components/market-shot";
import { TextLink } from "@/components/brief-link";
import { Container } from "@/components/container";
import {
  AGENT_CONTROL_PLANE_BAND,
  AGENT_CONTROL_PLANE_HOME_LEAD,
  AGENT_CONTROL_PLANE_PATH,
  AGENT_CONTROL_PLANE_TITLE,
  AGENT_EXAMPLE_DATA_CAPTION,
} from "@/lib/agent-control-plane";
import {
  EXAMPLE_DATA_CAPTION,
  MARKET_INTELLIGENCE_BAND,
  MARKET_INTELLIGENCE_LEAD,
  MARKET_INTELLIGENCE_PATH,
  MARKET_INTELLIGENCE_TITLE,
} from "@/lib/market-intelligence";

export function FeaturedWork() {
  return (
    <>
      <section id="selected-work" aria-labelledby="selected-work-heading" className="on-ink relative scroll-mt-24 overflow-hidden bg-ink text-bone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgb(224_150_72/0.18),transparent_58%)]"
        />
        <Container className="relative grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-5">
            <p className="kicker">Selected work</p>
            <h2 id="selected-work-heading" className="display mt-4 text-[clamp(2.45rem,4.6vw,4.15rem)] text-balance">
              {MARKET_INTELLIGENCE_TITLE}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-mist">{MARKET_INTELLIGENCE_BAND}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-mist">{MARKET_INTELLIGENCE_LEAD}</p>
            <div className="mt-6">
              <TextLink href={MARKET_INTELLIGENCE_PATH} tone="light">
                How it is built
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Link href={MARKET_INTELLIGENCE_PATH} className="block rounded-sm">
              <MarketShot id="hero" sizes="(min-width: 1024px) 640px, 100vw" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-mist">{EXAMPLE_DATA_CAPTION}</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="keel-heading" className="on-ink relative overflow-hidden border-t border-ink-line bg-ink text-bone">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_48%,rgb(224_150_72/0.16),transparent_58%)]"
        />
        <Container className="relative grid items-center gap-10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="kicker">Selected work</p>
            <h2 id="keel-heading" className="display mt-4 text-[clamp(2.45rem,4.6vw,4.15rem)] text-balance">
              {AGENT_CONTROL_PLANE_TITLE}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-pretty text-mist">Agent Management Platform</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-mist">{AGENT_CONTROL_PLANE_BAND}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-pretty text-mist">{AGENT_CONTROL_PLANE_HOME_LEAD}</p>
            <div className="mt-6">
              <TextLink href={AGENT_CONTROL_PLANE_PATH} tone="light">
                How I designed it
              </TextLink>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <Link href={AGENT_CONTROL_PLANE_PATH} className="block rounded-sm">
              <AgentShot id="hero" sizes="(min-width: 1024px) 640px, 100vw" />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-mist">{AGENT_EXAMPLE_DATA_CAPTION}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
