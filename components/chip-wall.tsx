import type { ChipGroup } from "@/lib/services";

export function ChipWall({ groups }: { groups: readonly ChipGroup[] }) {
  return (
    <div className="mt-10 space-y-8">
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="kicker text-body">{group.label}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="border border-stone bg-bone px-3 py-2 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
