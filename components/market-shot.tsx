import { type MarketShotId, marketShots } from "@/lib/market-intelligence";

function srcSet(id: MarketShotId, ext: "avif" | "webp") {
  const shot = marketShots[id];
  return shot.widths.map((width) => `/images/market-intelligence/${id}-${width}.${ext} ${width}w`).join(", ");
}

export function MarketShot({
  id,
  sizes,
  priority = false,
  className = "",
}: {
  id: MarketShotId;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const shot = marketShots[id];
  const largest = shot.widths[shot.widths.length - 1];

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(id, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(id, "webp")} sizes={sizes} />
      <img
        src={`/images/market-intelligence/${id}-${largest}.webp`}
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

export function MarketPair({
  frame,
  callout,
  calloutCaption,
  caption,
}: {
  frame: MarketShotId;
  callout: MarketShotId;
  calloutCaption: string;
  caption: string;
}) {
  return (
    <figure className="mt-8">
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <MarketShot id={frame} sizes="(min-width: 1024px) 40rem, 100vw" />
        </div>
        <div className="lg:col-span-5">
          <MarketShot id={callout} sizes="(min-width: 1024px) 26rem, 100vw" />
          <p className="mt-3 text-sm leading-relaxed text-body">{calloutCaption}</p>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-body">{caption}</figcaption>
    </figure>
  );
}
