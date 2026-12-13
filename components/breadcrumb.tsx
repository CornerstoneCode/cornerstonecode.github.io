import Link from "next/link";
import type { Crumb } from "@/lib/json-ld";

export function Breadcrumb({ items, tone = "dark" }: { items: readonly Crumb[]; tone?: "dark" | "light" }) {
  const link = tone === "light" ? "hover:text-bone" : "hover:text-copy";
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.path} className="kicker kicker-quiet flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {last ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.path} className={`underline decoration-current/40 underline-offset-4 ${link}`}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
