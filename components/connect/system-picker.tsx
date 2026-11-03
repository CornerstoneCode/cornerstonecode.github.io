"use client";

import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ConnectDiagram } from "@/components/connect/connect-diagram";
import { useConnectSelection, type SelectedSystem } from "@/components/connect/connect-state";
import { QuoteLink } from "@/components/connect/quote-link";
import { MAX_SYSTEMS } from "@/lib/quote";
import { pickerGroups, TRADEMARK_NOTE, type ListedSystem } from "@/lib/systems";

export function SystemPicker() {
  const { items, selectedIds, toggle, addCustom, remove } = useConnectSelection();
  const [active, setActive] = useState(pickerGroups[0]?.id ?? "any");
  const [draft, setDraft] = useState("");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const group = pickerGroups.find((item) => item.id === active) ?? pickerGroups[0];

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = pickerGroups.findIndex((item) => item.id === active);
    let next = index;
    if (event.key === "ArrowRight") {
      next = (index + 1) % pickerGroups.length;
    } else if (event.key === "ArrowLeft") {
      next = (index - 1 + pickerGroups.length) % pickerGroups.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = pickerGroups.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const id = pickerGroups[next]?.id;
    if (!id) {
      return;
    }
    setActive(id);
    tabs.current[next]?.focus();
  }

  function onAdd(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const added = addCustom(draft);
    if (added) {
      setDraft("");
    }
  }

  return (
    <div id="what-do-you-run">
      <div className="grid items-start gap-8 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <p className="kicker text-body">Picker</p>
          <h2 className="display mt-3 text-[clamp(2rem,4vw,3.4rem)]">What do you run?</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-body">
            Select anything your company runs. Products in the list are examples. A homegrown app, a database, or a file drop counts the same.
          </p>
          <SelectedList items={items} onRemove={remove} />
          <form onSubmit={onAdd} className="mt-6">
            <label htmlFor="other-system" className="text-sm font-medium">
              Any other system
            </label>
            <div className="mt-2 flex flex-col gap-2 sm:flex-row">
              <input
                id="other-system"
                name="other-system"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={80}
                placeholder="Homegrown WMS, SFTP drop, AS/400…"
                className="min-h-11 w-full border border-stone bg-bone px-3 text-base text-ink placeholder:text-body"
              />
              <button type="submit" className="btn-ink inline-flex min-h-11 shrink-0 items-center justify-center px-5 text-sm font-semibold">
                Add
              </button>
            </div>
          </form>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <QuoteLink intent="quote">Get a quote</QuoteLink>
            <QuoteLink intent="call" tone="ink">
              Book a 30-minute call
            </QuoteLink>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-body">
            {items.length === 0
              ? "The quote link opens the contact form. Add systems first and they go with it."
              : `${items.length} of ${MAX_SYSTEMS} will be included on the quote link.`}
          </p>
        </div>
        <div className="on-ink order-1 bg-ink p-4 text-bone sm:p-6 lg:order-2 lg:col-span-7">
          <ConnectDiagram items={items} />
        </div>
      </div>

      <div className="mt-10">
        <div role="tablist" aria-label="System categories" className="flex flex-wrap gap-2" onKeyDown={onTabKey}>
          {pickerGroups.map((item, index) => {
            const selected = item.id === group?.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`system-tab-${item.id}`}
                aria-selected={selected}
                aria-controls="system-tab-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(item.id)}
                className={`inline-flex min-h-11 items-center px-3 text-sm ${selected ? "bg-ink text-bone" : "border border-stone text-ink"}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        {group ? (
          <div role="tabpanel" id="system-tab-panel" aria-labelledby={`system-tab-${group.id}`} className="mt-4">
            <ul className="flex flex-wrap gap-2" aria-label={group.label}>
              {group.systems.map((system) => (
                <li key={system.id}>
                  <SystemChip system={system} pressed={selectedIds.has(system.id)} onToggle={toggle} />
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-body">{TRADEMARK_NOTE}</p>
      </div>
    </div>
  );
}

function SelectedList({ items, onRemove }: { items: readonly SelectedSystem[]; onRemove: (id: string) => void }) {
  if (items.length === 0) {
    return <p className="mt-6 text-sm leading-relaxed text-body">Nothing selected yet.</p>;
  }
  return (
    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Selected systems">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="inline-flex min-h-11 items-center gap-2 border border-ink bg-ink px-3 text-sm text-bone"
          >
            <span aria-hidden="true" className="font-mono text-xs text-amber">
              {item.mark}
            </span>
            {item.name}
            <span className="sr-only">Remove</span>
            <span aria-hidden="true">×</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function SystemChip({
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
      className={`inline-flex min-h-11 items-center gap-2 px-3 text-sm ${pressed ? "bg-ink text-bone" : "border border-stone bg-bone text-ink"}`}
    >
      <span aria-hidden="true" className={`font-mono text-xs ${pressed ? "text-amber" : "text-body"}`}>
        {system.mark}
      </span>
      {system.name}
    </button>
  );
}
