import { GITHUB_URL, LINKEDIN_URL, SESSIONIZE_URL, X_HANDLE, X_URL } from "@/lib/site";

const profiles = [
  { href: GITHUB_URL, label: "GitHub" },
  { href: X_URL, label: `X ${X_HANDLE}` },
  { href: LINKEDIN_URL, label: "LinkedIn" },
  { href: SESSIONIZE_URL, label: "Sessionize" },
] as const;

export function ProfileLinks({
  tone = "dark",
  layout = "row",
}: {
  tone?: "dark" | "light";
  layout?: "row" | "stack";
}) {
  const color =
    tone === "light"
      ? "text-bone decoration-ash hover:decoration-amber"
      : "text-copy decoration-line hover:text-bronze hover:decoration-bronze";
  const list = layout === "row" ? "flex flex-wrap gap-x-6" : "max-w-xl";

  return (
    <ul className={list}>
      {profiles.map((profile) => (
        <li key={profile.href}>
          <a
            href={profile.href}
            className={`inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 ${color}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            {profile.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
