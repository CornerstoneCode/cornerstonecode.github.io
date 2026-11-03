import { Container } from "@/components/container";
import { platforms } from "@/lib/build";

export function PlatformShowcase() {
  return (
    <section id="platforms" aria-labelledby="platforms-heading" className="scroll-mt-24 bg-bone">
      <Container className="py-20 lg:py-28">
        <p className="kicker text-body">Capability</p>
        <h2 id="platforms-heading" className="display mt-4 max-w-3xl text-[clamp(2.2rem,4.5vw,4rem)]">
          Any platform, any device.
        </h2>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((item) => (
            <li key={item.title}>
              <div className="overflow-hidden rounded-lg border border-stone bg-ink text-bone shadow-[0_16px_40px_rgba(20,17,15,0.08)]">
                <Tile frame={item.frame} />
              </div>
              <p className="mt-3 text-sm font-medium tracking-tight">{item.title}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Tile({ frame }: { frame: string }) {
  if (frame === "phone") {
    return (
      <div className="flex h-36 items-center justify-center bg-[#100e0c]">
        <div className="h-28 w-16 rounded-xl border border-amber/40 bg-[#0c0a09] p-1.5">
          <div className="h-1 w-6 rounded-full bg-bone/30" />
          <div className="mt-2 space-y-1">
            <div className="h-1.5 w-full rounded bg-amber/80" />
            <div className="h-1.5 w-4/5 rounded bg-bone/20" />
            <div className="h-1.5 w-3/5 rounded bg-bone/20" />
          </div>
        </div>
      </div>
    );
  }
  if (frame === "api") {
    return (
      <pre className="h-36 overflow-hidden bg-[#0c0a09] p-4 font-mono text-[11px] leading-relaxed text-bone/80">
        <span className="text-amber">POST</span> /jobs{"\n"}
        {"{"} site, crew, window {"}"}
        {"\n"}
        <span className="text-bone/75">201 created</span>
      </pre>
    );
  }
  if (frame === "ai") {
    return (
      <div className="flex h-36 flex-col justify-between bg-[#0c0a09] p-4">
        <p className="text-xs text-bone/80">Draft the crew note for Harbor dock.</p>
        <div className="flex items-center justify-between border-t border-bone/10 pt-3">
          <p className="text-[11px] text-bone/55">Waiting for a person</p>
          <span className="rounded-full bg-amber px-2 py-1 text-[10px] font-semibold text-ink">Approve</span>
        </div>
      </div>
    );
  }
  if (frame === "desktop") {
    return (
      <div className="h-36 bg-[#100e0c] p-3">
        <div className="flex h-full overflow-hidden rounded border border-bone/15">
          <div className="w-8 border-r border-bone/10" />
          <div className="flex-1 p-2">
            <div className="h-2 w-16 rounded bg-bone/70" />
            <div className="mt-2 h-10 rounded bg-amber/20" />
          </div>
        </div>
      </div>
    );
  }
  if (frame === "portal") {
    return (
      <div className="grid h-36 grid-cols-3 gap-2 bg-[#0c0a09] p-3">
        {["Open", "Today", "Done"].map((label) => (
          <div key={label} className="rounded border border-bone/10 p-2">
            <p className="text-[10px] text-bone/50">{label}</p>
            <p className="mt-2 text-lg text-bone">{label === "Open" ? "8" : label === "Today" ? "5" : "12"}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="h-36 bg-[#0c0a09] p-3">
      <div className="flex h-full gap-2">
        <div className="w-10 rounded bg-bone/5" />
        <div className="flex flex-1 flex-col justify-end">
          <div className="h-8 rounded bg-gradient-to-t from-amber/40 to-transparent" />
          <div className="mt-2 h-1.5 w-2/3 rounded bg-bone/25" />
        </div>
      </div>
    </div>
  );
}
