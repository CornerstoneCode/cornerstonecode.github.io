import { type AgentShotId, agentShots } from "@/lib/agent-control-plane";

function srcSet(id: AgentShotId, ext: "avif" | "webp") {
  const shot = agentShots[id];
  return shot.widths.map((width) => `/images/agent-control-plane/${id}-${width}.${ext} ${width}w`).join(", ");
}

export function AgentShot({
  id,
  sizes,
  priority = false,
  className = "",
}: {
  id: AgentShotId;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const shot = agentShots[id];
  const largest = shot.widths[shot.widths.length - 1];

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(id, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(id, "webp")} sizes={sizes} />
      <img
        src={`/images/agent-control-plane/${id}-${largest}.webp`}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`h-auto w-full ${className}`}
      />
    </picture>
  );
}

export function AgentPair({
  frame,
  callout,
  calloutCaption,
  caption,
}: {
  frame: AgentShotId;
  callout: AgentShotId;
  calloutCaption: string;
  caption: string;
}) {
  return (
    <figure className="mt-8">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <AgentShot id={frame} sizes="(min-width: 1024px) 40rem, 100vw" />
        </div>
        <div className="lg:col-span-5">
          <AgentShot id={callout} sizes="(min-width: 1024px) 26rem, 100vw" />
          <p className="mt-3 text-sm leading-relaxed text-body">{calloutCaption}</p>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-body">{caption}</figcaption>
    </figure>
  );
}
