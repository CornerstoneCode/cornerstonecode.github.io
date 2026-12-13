import type { OpenSourcePoint } from "@/lib/open-source";

export function PointList({
  items,
  tone = "light",
}: {
  items: readonly OpenSourcePoint[];
  tone?: "light" | "ink";
}) {
  const rule = tone === "ink" ? "border-ink-line" : "border-line";
  const label = tone === "ink" ? "text-bone" : "text-copy";
  const detail = tone === "ink" ? "text-mist" : "text-body";

  return (
    <ul className={`mt-12 border-t ${rule}`}>
      {items.map((item) => (
        <li key={item.label} className={`grid grid-cols-12 gap-x-6 gap-y-2 border-b ${rule} py-6`}>
          <h3 className={`col-span-12 text-base font-semibold md:col-span-4 ${label}`}>{item.label}</h3>
          <p className={`col-span-12 text-base leading-relaxed md:col-span-8 ${detail}`}>{item.detail}</p>
        </li>
      ))}
    </ul>
  );
}
