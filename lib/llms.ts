import { offers, SHOW_PRICES, formatFromPrice } from "@/lib/offers";
import { getPillar } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { practiceGroups } from "@/lib/practices";
import { OPEN_SOURCE_DESCRIPTION, openSourceProjects } from "@/lib/open-source";
import {
  absoluteUrl,
  BIRMINGHAM_PATH,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  CONVERSATION_CTA,
  GITHUB_URL,
  HERO_HEADLINE,
  HERO_SUPPORT,
  LOCATION,
  OPEN_SOURCE_PATH,
  PRINCIPAL_CREDENTIALS,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  SITE_NAME,
} from "@/lib/site";

function priceBit(amount: number): string {
  return SHOW_PRICES ? `, ${formatFromPrice(amount)}` : "";
}

function practiceLines(): string {
  const lines: string[] = [];
  for (const group of practiceGroups) {
    if (group.id === "modernize-build") {
      for (const slug of ["modernize", "build"] as const) {
        const pillar = getPillar(slug);
        if (pillar) lines.push(`- [${pillar.name}](${absoluteUrl(pillarPath(pillar.slug))}): ${pillar.llmsLine}`);
      }
      continue;
    }
    if (group.id === "open-source") {
      lines.push(`- [Open source](${absoluteUrl(OPEN_SOURCE_PATH)}): ${group.summary}`);
      continue;
    }
    const pillar = getPillar(group.id);
    if (pillar) lines.push(`- [${pillar.name}](${absoluteUrl(pillarPath(pillar.slug))}): ${pillar.llmsLine}`);
  }
  const lead = getPillar("lead");
  if (lead) lines.push(`- [${lead.name}](${absoluteUrl(pillarPath(lead.slug))}): ${lead.llmsLine}`);
  return lines.join("\n");
}

export function llmsText(): string {
  const services = practiceLines();

  const offerLines = offers
    .map(
      (offer) =>
        `- [${offer.name}](${absoluteUrl(`/offers#${offer.slug}`)}): ${offer.length}${priceBit(offer.priceFrom)}. ${offer.llmsLine}${SHOW_PRICES ? " Fee credited toward the next phase within 60 days." : " Fixed scope. Quote after a free call. If you continue, that fee is credited toward the next phase."}`,
    )
    .join("\n");

  const openSource = [
    `- [Open Source](${absoluteUrl(OPEN_SOURCE_PATH)}): ${OPEN_SOURCE_DESCRIPTION} Organization: ${GITHUB_URL}.`,
    ...openSourceProjects.map((project) => {
      const links = project.links.map((link) => `${link.label}: ${link.href}.`).join(" ");
      return `- [${project.name}](${absoluteUrl(project.path)}): ${project.description} ${links}`;
    }),
  ].join("\n");

  return `# ${SITE_NAME}

> ${SITE_NAME} is a senior-led software firm in ${LOCATION}, working with companies across the country. ${HERO_HEADLINE}. ${HERO_SUPPORT} Practices, in order: Connect, AI, Modernize and build, Open source, then Lead for fractional technical leadership. Led by ${PRINCIPAL_NAME}, ${PRINCIPAL_ROLE}. First steps are small and fixed-scope. If you continue, that fee is credited toward the next phase.

## Services

${services}

## Offers

${offerLines}

## Pages

- [Home](${absoluteUrl("/")}): ${HERO_HEADLINE}. ${HERO_SUPPORT}
- [Offers](${absoluteUrl("/offers")}): Fixed-scope starter offers for each practice.
- [Services](${absoluteUrl("/services")}): Connect, AI, modernize and build, and open source, with Lead for fractional technical leadership. Named first steps are listed with their length.
- [About](${absoluteUrl("/about")}): ${PRINCIPAL_NAME}, ${PRINCIPAL_ROLE}, leads ${SITE_NAME} in ${LOCATION}. ${PRINCIPAL_CREDENTIALS}
- [Birmingham](${absoluteUrl(BIRMINGHAM_PATH)}): Software consulting based in Birmingham, meeting across Hoover, Vestavia Hills, Homewood, Mountain Brook, Trussville, and Pelham, with reach to Tuscaloosa and Huntsville, and clients nationwide.
- [Contact](${absoluteUrl("/contact")}): ${CONVERSATION_CTA}. Email ${CONTACT_EMAIL}.

## Open source

${openSource}

Content last updated: ${CONTENT_UPDATED}.
`;
}
