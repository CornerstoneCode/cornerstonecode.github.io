import type { Faq } from "@/lib/faqs";
import type { Service } from "@/lib/services";
import { servicePath } from "@/lib/services";
import { CONTACT_EMAIL, LOCATION, PRINCIPAL_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export type Crumb = {
  name: string;
  path: string;
};

const orgId = `${SITE_URL}/#organization`;
const personId = `${SITE_URL}/#principal`;

function areaServed() {
  return [
    {
      "@type": "City",
      name: "Birmingham",
      containedInPlace: {
        "@type": "State",
        name: "Alabama",
      },
    },
    {
      "@type": "Country",
      name: "United States",
    },
  ];
}

function postalAddress() {
  return {
    "@type": "PostalAddress",
    addressLocality: "Birmingham",
    addressRegion: "AL",
    addressCountry: "US",
  };
}

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": orgId,
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    description: SITE_DESCRIPTION,
    founder: { "@id": personId },
    address: postalAddress(),
    areaServed: areaServed(),
  };
}

function personNode() {
  return {
    "@type": "Person",
    "@id": personId,
    name: PRINCIPAL_NAME,
    jobTitle: "Principal Architect",
    workLocation: {
      "@type": "Place",
      name: LOCATION,
      address: postalAddress(),
    },
  };
}

function professionalServiceNode() {
  return {
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#practice`,
    name: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    description: SITE_DESCRIPTION,
    provider: { "@id": orgId },
    founder: { "@id": personId },
    address: postalAddress(),
    areaServed: areaServed(),
  };
}

export function faqPageNode(faqs: readonly Faq[], id: string) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbNode(crumbs: readonly Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}

export function homeJsonLd(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      professionalServiceNode(),
      personNode(),
      faqPageNode(faqs, `${SITE_URL}/#faq`),
    ],
  };
}

export function pageJsonLd({
  crumbs,
  service,
  faqs,
}: {
  crumbs: readonly Crumb[];
  service?: Service;
  faqs?: readonly Faq[];
}) {
  const graph: Record<string, unknown>[] = [breadcrumbNode(crumbs)];

  if (service) {
    const url = `${SITE_URL}${servicePath(service.slug)}`;
    graph.push(organizationNode(), personNode(), {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.seoTitle,
      serviceType: service.name,
      description: service.definition.join(" "),
      url,
      provider: { "@id": orgId },
      areaServed: areaServed(),
    });
  }

  if (faqs && faqs.length > 0) {
    const path = crumbs[crumbs.length - 1]?.path ?? "/";
    graph.push(faqPageNode(faqs, `${SITE_URL}${path === "/" ? "" : path}#faq`));
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
