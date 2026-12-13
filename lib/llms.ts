import { offers, SHOW_PRICES, formatFromPrice } from "@/lib/offers";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { OPEN_SOURCE_DESCRIPTION, openSourceProjects } from "@/lib/open-source";
import {
  absoluteUrl,
  BIRMINGHAM_PATH,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  GITHUB_URL,
  HERO_SUBHEAD,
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

export function llmsText(): string {
  const services = pillars
    .map((pillar) => `- [${pillar.heroLine}](${absoluteUrl(pillarPath(pillar.slug))}): ${pillar.llmsLine}`)
    .join("\n");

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

> ${SITE_NAME} is a senior-led software firm in ${LOCATION}, working with companies across the country. ${HERO_SUBHEAD} The firm also provides fractional technical leadership, brings in AI where it is worth it, with limits, and maintains MIT-licensed open source at ${absoluteUrl(OPEN_SOURCE_PATH)}. Led by ${PRINCIPAL_NAME}, ${PRINCIPAL_ROLE}. First steps are small and fixed-scope. If you continue, that fee is credited toward the next phase.

## Services

${services}

## Offers

${offerLines}

## Pages

- [Home](${absoluteUrl("/")}): ${HERO_SUBHEAD}
- [Offers](${absoluteUrl("/offers")}): Fixed-scope starter offers for each practice.
- [Services](${absoluteUrl("/services")}): Five ways we work with companies: Build, Connect, Modernize, Lead, and AI. Each starts with a small, fixed first step.
- [About](${absoluteUrl("/about")}): ${PRINCIPAL_NAME}, ${PRINCIPAL_ROLE}, leads ${SITE_NAME} in ${LOCATION}. ${PRINCIPAL_CREDENTIALS}
- [Birmingham](${absoluteUrl(BIRMINGHAM_PATH)}): Software consulting based in Birmingham, meeting across Hoover, Vestavia Hills, Homewood, Mountain Brook, Trussville, and Pelham, with reach to Tuscaloosa and Huntsville, and clients nationwide.
- [Contact](${absoluteUrl("/contact")}): Book a 30-minute call. Email ${CONTACT_EMAIL}.

## Open source

${openSource}

Content last updated: ${CONTENT_UPDATED}.
`;
}
