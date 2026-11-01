import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

/**
 * Organization and ProfessionalService graph for the home page.
 * Facts are limited to what the practice states publicly.
 */
export function organizationJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  const personId = `${SITE_URL}/#principal`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_NAME,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        description: SITE_DESCRIPTION,
        founder: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Birmingham",
          addressRegion: "AL",
          addressCountry: "US",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#practice`,
        name: SITE_NAME,
        url: SITE_URL,
        email: CONTACT_EMAIL,
        description: SITE_DESCRIPTION,
        provider: { "@id": orgId },
        areaServed: "US",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Birmingham",
          addressRegion: "AL",
          addressCountry: "US",
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: PRINCIPAL_NAME,
        jobTitle: "Principal Architect",
        workLocation: {
          "@type": "Place",
          name: LOCATION,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Birmingham",
            addressRegion: "AL",
            addressCountry: "US",
          },
        },
      },
    ],
  };
}
