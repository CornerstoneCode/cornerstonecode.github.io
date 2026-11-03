"use client";

import { useMemo, useState } from "react";
import { useConnectSelection } from "@/components/connect/connect-state";
import { catalogCount, systemCategories, TRADEMARK_NOTE, type ListedSystem } from "@/lib/systems";

const total = catalogCount();

export function SystemCatalog() {
  const { selectedIds, toggle } = useConnectSelection();
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState("all");
  const needle = query.trim().toLowerCase();

  const visible = useMemo(() => {
    return systemCategories
      .filter((category) => categoryId === "all" || category.id === categoryId)
      .map((category) => ({
        ...category,
        systems: category.systems.filter((system) => {
          if (!needle) {
            return true;
          }
          return system.name.toLowerCase().includes(needle) || category.label.toLowerCase().includes(needle);
        }),
      }))
      .filter((category) => category.systems.length > 0);
  }, [categoryId, needle]);

  const shown = visible.reduce((count, category) => count + category.systems.length, 0);

  return (
    <div>
      <div className="sticky top-[4.5rem] z-30 -mx-5 border-b border-stone bg-bone/95 px-5 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
        <label htmlFor="system-search" className="kicker text-body">
          Search the catalog
        </label>
        <input
          id="system-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by product or category"
          className="mt-2 min-h-11 w-full border border-stone bg-bone px-3 text-base text-ink placeholder:text-body"
        />
        <p className="mt-2 text-sm text-body" aria-live="polite">
          Showing {shown} of {total}
          {shown === 0 ? ". Nothing in the catalog matches. If it has an API, a database, or a file export, we can still connect it." : "."}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <FilterChip label="All" pressed={categoryId === "all"} onClick={() => setCategoryId("all")} />
        {systemCategories.map((category) => (
          <FilterChip
            key={category.id}
            label={category.label}
            pressed={categoryId === category.id}
            onClick={() => setCategoryId(category.id)}
          />
        ))}
      </div>

      <div className="mt-8 space-y-10">
        {visible.map((category) => (
          <section key={category.id} aria-labelledby={`catalog-${category.id}`}>
            <h3 id={`catalog-${category.id}`} className="kicker text-body">
              {category.label}
            </h3>
            <ul className="mt-3 border-t border-stone">
              {category.systems.map((system) => (
                <li key={system.id} className="border-b border-stone">
                  <CatalogRow system={system} pressed={selectedIds.has(system.id)} onToggle={toggle} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-body">{TRADEMARK_NOTE}</p>
    </div>
  );
}

function FilterChip({ label, pressed, onClick }: { label: string; pressed: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center px-3 text-sm ${pressed ? "bg-ink text-bone" : "border border-stone text-ink"}`}
    >
      {label}
    </button>
  );
}

function CatalogRow({
  system,
  pressed,
  onToggle,
}: {
  system: ListedSystem;
  pressed: boolean;
  onToggle: (system: ListedSystem) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onToggle(system)}
      className="flex min-h-12 w-full items-center gap-4 py-2 text-left"
    >
      <span aria-hidden="true" className={`grid size-10 shrink-0 place-items-center border font-mono text-xs ${pressed ? "border-ink bg-ink text-amber" : "border-stone text-ink"}`}>
        {system.mark}
      </span>
      <span className="text-base">{system.name}</span>
      {system.via === "database" ? <span className="kicker text-body">Database</span> : null}
      <span className="ml-auto text-sm text-body">{pressed ? "Selected" : "Add"}</span>
    </button>
  );
}
