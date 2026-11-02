export const pillarSlugs = ["build", "connect", "modernize", "lead", "ai"] as const;

export type PillarSlug = (typeof pillarSlugs)[number];

export function isPillarSlug(slug: string): slug is PillarSlug {
  return (pillarSlugs as readonly string[]).includes(slug);
}

export function pillarPath(slug: PillarSlug): string {
  return `/${slug}`;
}

export function pillarCode(slug: PillarSlug): string {
  const index = pillarSlugs.indexOf(slug);
  return String(index + 1).padStart(2, "0");
}
