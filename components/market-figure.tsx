import { type MarketFigureId, marketFigures } from "@/lib/market-intelligence";

const width = 1600;
const height = 1000;

export function MarketFigure({ id }: { id: MarketFigureId }) {
  const figure = marketFigures.find((item) => item.id === id);
  if (!figure) return null;
  const base = `/images/market-intelligence/${figure.id}`;
  const sizes = "(min-width: 1024px) 56rem, 100vw";

  return (
    <figure className="mt-6 max-w-4xl">
      <picture>
        <source
          type="image/avif"
          srcSet={`${base}-960.avif 960w, ${base}-1600.avif 1600w`}
          sizes={sizes}
        />
        <source
          type="image/webp"
          srcSet={`${base}-960.webp 960w, ${base}-1600.webp 1600w`}
          sizes={sizes}
        />
        <img
          src={`${base}-1600.webp`}
          alt={figure.alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full border border-line"
        />
      </picture>
      <figcaption className="mt-2 text-sm leading-relaxed text-body">{figure.caption}</figcaption>
    </figure>
  );
}
