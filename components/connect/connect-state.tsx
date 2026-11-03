"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { findSystemByName, markFor, type ListedSystem } from "@/lib/systems";
import { cleanSystemName, MAX_SYSTEMS } from "@/lib/quote";

export type SelectedSystem = ListedSystem;

type ConnectContextValue = {
  items: readonly SelectedSystem[];
  selectedIds: ReadonlySet<string>;
  announce: string;
  toggle: (system: ListedSystem) => void;
  addCustom: (name: string) => boolean;
  remove: (id: string) => void;
};

const ConnectContext = createContext<ConnectContextValue | null>(null);

function countPhrase(count: number): string {
  if (count === 0) {
    return "No systems selected.";
  }
  if (count === 1) {
    return "1 system connects to the hub.";
  }
  return `${count} systems connect to the hub.`;
}

export function ConnectState({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<SelectedSystem[]>([]);
  const [announce, setAnnounce] = useState("");

  const toggle = useCallback((system: ListedSystem) => {
    const exists = items.some((item) => item.id === system.id);
    if (exists) {
      const next = items.filter((item) => item.id !== system.id);
      setItems(next);
      setAnnounce(`${system.name} removed. ${countPhrase(next.length)}`);
      return;
    }
    if (items.length >= MAX_SYSTEMS) {
      setAnnounce(`You can send ${MAX_SYSTEMS} systems with a quote. Remove one to add another.`);
      return;
    }
    const next = [...items, system];
    setItems(next);
    setAnnounce(`${system.name} added. ${countPhrase(next.length)}`);
  }, [items]);

  const addCustom = useCallback((raw: string) => {
    const name = cleanSystemName(raw);
    if (!name) {
      setAnnounce("Type a system name first.");
      return false;
    }
    const known = findSystemByName(name);
    const system: SelectedSystem = known ?? { id: `custom:${name.toLowerCase()}`, name, mark: markFor(name) };
    if (items.some((item) => item.id === system.id || item.name.toLowerCase() === system.name.toLowerCase())) {
      setAnnounce(`${system.name} is already selected.`);
      return false;
    }
    if (items.length >= MAX_SYSTEMS) {
      setAnnounce(`You can send ${MAX_SYSTEMS} systems with a quote. Remove one to add another.`);
      return false;
    }
    const next = [...items, system];
    setItems(next);
    setAnnounce(`${system.name} added. ${countPhrase(next.length)}`);
    return true;
  }, [items]);

  const remove = useCallback((id: string) => {
    const system = items.find((item) => item.id === id);
    if (!system) {
      return;
    }
    const next = items.filter((item) => item.id !== id);
    setItems(next);
    setAnnounce(`${system.name} removed. ${countPhrase(next.length)}`);
  }, [items]);

  const selectedIds = useMemo(() => new Set(items.map((item) => item.id)), [items]);

  const value = useMemo(
    () => ({ items, selectedIds, announce, toggle, addCustom, remove }),
    [items, selectedIds, announce, toggle, addCustom, remove],
  );

  return (
    <ConnectContext.Provider value={value}>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      {children}
    </ConnectContext.Provider>
  );
}

export function useConnectSelection(): ConnectContextValue {
  const value = useContext(ConnectContext);
  if (!value) {
    throw new Error("useConnectSelection must be used inside ConnectState");
  }
  return value;
}
