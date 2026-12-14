export function ExternalLinks({
  links,
  tone,
}: {
  links: readonly { href: string; label: string }[];
  tone: "light" | "dark";
}) {
  const color =
    tone === "light"
      ? "text-bone decoration-ash hover:decoration-amber"
      : "text-copy decoration-line hover:text-bronze hover:decoration-bronze";
  return (
    <ul className="mt-8 max-w-xl">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className={`block min-h-11 py-2 text-sm font-semibold leading-snug underline underline-offset-4 ${color}`}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
