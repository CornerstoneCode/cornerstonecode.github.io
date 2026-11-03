export const MAX_SYSTEMS = 12;
const MAX_NAME = 80;

export type ContactIntent = "quote" | "call";

export function cleanSystemName(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME);
}

export function uniqueSystemNames(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const names: string[] = [];
  for (const value of values) {
    const name = cleanSystemName(value);
    const key = name.toLowerCase();
    if (!name || seen.has(key)) {
      continue;
    }
    seen.add(key);
    names.push(name);
    if (names.length >= MAX_SYSTEMS) {
      break;
    }
  }
  return names;
}

export function systemsFromParam(value: string | string[] | undefined): string[] {
  const list = Array.isArray(value) ? value : value ? [value] : [];
  return uniqueSystemNames(list);
}

export function contactPath(names: readonly string[], intent: ContactIntent): string {
  const params = new URLSearchParams();
  params.set("intent", intent);
  for (const name of uniqueSystemNames(names)) {
    params.append("system", name);
  }
  return `/contact?${params.toString()}`;
}

export function briefPrefill(intent: string, systems: readonly string[]): string {
  const known = intent === "quote" || intent === "call";
  if (!known && systems.length === 0) {
    return "";
  }
  const header =
    systems.length > 0 ? `Systems to connect:\n${systems.map((name) => `- ${name}`).join("\n")}\n\n` : "";
  const prompt =
    intent === "quote"
      ? "What should move between these systems, and what should a person still approve?"
      : "What are you trying to connect, and what should a person still approve?";
  return `${header}${prompt}\n`;
}
