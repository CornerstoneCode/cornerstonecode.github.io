import { offers, SHOW_PRICES, formatFromPrice } from "@/lib/offers";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { HEYPOCKET_INSTALL_URL, HEYPOCKET_LANDING_URL, HEYPOCKET_REPO_URL, HEYPOCKET_SYNC_DESCRIPTION } from "@/lib/open-source";
import { absoluteUrl, BIRMINGHAM_PATH, CONTACT_EMAIL, CONTENT_UPDATED, HERO_SUBHEAD, HEYPOCKET_SYNC_PATH, LOCATION, PRINCIPAL_NAME, SITE_NAME } from "@/lib/site";

function priceBit(amount: number): string {
  return SHOW_PRICES ? `, ${formatFromPrice(amount)}` : "";
}

export function llmsText(): string {
  const services = pillars
    .map((pillar) => `- [${pillar.seoTitle}](${absoluteUrl(pillarPath(pillar.slug))}): ${pillar.llmsLine}`)
    .join("\n");

  const offerLines = offers
    .map(
      (offer) =>
        `- [${offer.name}](${absoluteUrl(`/offers#${offer.slug}`)}): ${offer.length}${priceBit(offer.priceFrom)}. ${offer.llmsLine}${SHOW_PRICES ? " Fee credited toward the next phase within 60 days." : " Fixed scope. Quote after a free call. If you continue, that fee is credited toward the next phase."}`,
    )
    .join("\n");

  return `# ${SITE_NAME}

> ${SITE_NAME} is the software consultancy of ${PRINCIPAL_NAME}, a senior engineer and engineering leader in ${LOCATION}. ${HERO_SUBHEAD} The practice also leads engineering decisions and builds or advises on AI. Clients are served in the Birmingham metro and nationwide, including remote. The work is senior and US-based. Rates are competitive and fair, often well below agency pricing, and quoted after a free call. Engagements are founder-led: the person who designs the system builds it. First steps are named and fixed-scope. If you continue, that fee is credited toward the next phase.

## Services

${services}

## Offers

${offerLines}

## Pages

- [Home](${absoluteUrl("/")}): ${HERO_SUBHEAD}
- [Offers](${absoluteUrl("/offers")}): Fixed-fee starter offers for each practice.
- [Services](${absoluteUrl("/services")}): Index of Build, Connect, Modernize, Lead, and AI.
- [About](${absoluteUrl("/about")}): ${PRINCIPAL_NAME} and the practice, ${LOCATION}. B.S. Computer Science, University of Alabama at Birmingham; Certified ScrumMaster; Professional Certificate in Applied Leadership, Brent Consulting.
- [Birmingham](${absoluteUrl(BIRMINGHAM_PATH)}): Software consulting based in Birmingham, meeting across Hoover, Vestavia Hills, Homewood, Mountain Brook, Trussville, and Pelham, with reach to Tuscaloosa and Huntsville, and clients nationwide.
- [Contact](${absoluteUrl("/contact")}): Book a 30-minute call. Email ${CONTACT_EMAIL}.
- [HeyPocket Sync](${absoluteUrl(HEYPOCKET_SYNC_PATH)}): ${HEYPOCKET_SYNC_DESCRIPTION} Repository: ${HEYPOCKET_REPO_URL}. Landing page: ${HEYPOCKET_LANDING_URL}. Obsidian community plugins: ${HEYPOCKET_INSTALL_URL}.

Content last updated: ${CONTENT_UPDATED}.
`;
}
