import type { Faq } from "@/lib/faqs";
import { SHOW_PRICES, type Offer } from "@/lib/offers";
import { getPillar } from "@/lib/services";
import {
  OPEN_SOURCE_DESCRIPTION,
  OPEN_SOURCE_TITLE,
  type OpenSourceProject,
  getOpenSourceProject,
  heypocketShots,
  openSourceProjects,
} from "@/lib/open-source";
import type { Pillar } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { communityOrganizations } from "@/lib/profile";
import { siteConfig } from "@/lib/site-config";
import {
  absoluteUrl,
  BIRMINGHAM_PATH,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  GITHUB_URL,
  HEYPOCKET_SYNC_PATH,
  OPEN_SOURCE_PATH,
  LINKEDIN_URL,
  SESSIONIZE_URL,
  X_URL,
  LOCATION,
  METRO_CITIES,
  PRINCIPAL_NAME,
  PRINCIPAL_ROLE,
  REACH_CITIES,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/lib/site";

export type Crumb = {
  name: string;
  path: string;
};

const orgId = absoluteUrl("/#organization");
const personId = absoluteUrl("/#principal");

function postalAddress() {
  return {
    "@type": "PostalAddress",
    addressLocality: "Birmingham",
    addressRegion: "AL",
    addressCountry: "US",
  };
}

function city(name: string) {
  return {
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: "Alabama" },
  };
}

function areaServed() {
  return [
    city("Birmingham"),
    ...METRO_CITIES.map((name) => city(name)),
    ...REACH_CITIES.map((name) => city(name)),
    { "@type": "Country", name: "United States" },
  ];
}

function organizationNode() {
  const node: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    email: CONTACT_EMAIL,
    description: SITE_DESCRIPTION,
    founder: { "@id": personId },
    sameAs: [GITHUB_URL],
    address: postalAddress(),
  };
  if (siteConfig.consultingEnabled) node.areaServed = areaServed();
  return node;
}

function personNode() {
  const node: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: PRINCIPAL_NAME,
    jobTitle: PRINCIPAL_ROLE,
    url: absoluteUrl("/about"),
    sameAs: siteConfig.consultingEnabled
      ? [LINKEDIN_URL, GITHUB_URL, SESSIONIZE_URL]
      : [LINKEDIN_URL, GITHUB_URL, SESSIONIZE_URL, X_URL],
    workLocation: {
      "@type": "Place",
      name: LOCATION,
      address: postalAddress(),
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Alabama at Birmingham",
    },
    hasCredential: siteConfig.consultingEnabled
      ? [
          { "@type": "EducationalOccupationalCredential", name: "UAB Computer Science Alumnus" },
          { "@type": "EducationalOccupationalCredential", name: "Strategic AI Advisory Board Member" },
          { "@type": "EducationalOccupationalCredential", name: ".NET Foundation Member" },
          { "@type": "EducationalOccupationalCredential", name: "Open-Source Contributor" },
          { "@type": "EducationalOccupationalCredential", name: "Conference Speaker" },
          { "@type": "EducationalOccupationalCredential", name: "Certified ScrumMaster" },
          { "@type": "EducationalOccupationalCredential", name: "Applied Leadership" },
        ]
      : [
          { "@type": "EducationalOccupationalCredential", name: "UAB Computer Science Alumnus" },
          { "@type": "EducationalOccupationalCredential", name: ".NET Foundation Member" },
          { "@type": "EducationalOccupationalCredential", name: "Open-Source Contributor" },
          { "@type": "EducationalOccupationalCredential", name: "Conference Speaker" },
          { "@type": "EducationalOccupationalCredential", name: "Certified ScrumMaster" },
        ],
  };
  if (siteConfig.consultingEnabled) {
    node.worksFor = { "@id": orgId };
  } else {
    node.description = SITE_DESCRIPTION;
    node.memberOf = communityOrganizations.map((org) => ({
      "@type": "OrganizationRole",
      roleName: org.roleName,
      memberOf: {
        "@type": "Organization",
        name: org.name,
      },
    }));
  }
  return node;
}

function professionalServiceNode() {
  return {
    "@type": "ProfessionalService",
    "@id": absoluteUrl("/#practice"),
    name: SITE_NAME,
    url: absoluteUrl("/"),
    email: CONTACT_EMAIL,
    description: SITE_DESCRIPTION,
    provider: { "@id": orgId },
    founder: { "@id": personId },
    address: postalAddress(),
    areaServed: areaServed(),
  };
}

export function offerNode(offer: Offer) {
  const url = absoluteUrl(`/offers#${offer.slug}`);
  const node: Record<string, unknown> = {
    "@type": "Offer",
    "@id": url,
    name: offer.name,
    description: `${offer.summary} ${offer.length}.`,
    url,
    seller: { "@id": orgId },
  };
  if (SHOW_PRICES) {
    node.price = offer.priceFrom;
    node.priceCurrency = "USD";
  }
  return node;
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
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function homeJsonLd() {
  if (!siteConfig.consultingEnabled) {
    return {
      "@context": "https://schema.org",
      "@graph": [personNode()],
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), professionalServiceNode(), personNode()],
  };
}

export function pageJsonLd({
  crumbs,
  pillar,
  offers,
  faqs,
  extra,
  firm = false,
}: {
  crumbs: readonly Crumb[];
  pillar?: Pillar;
  offers?: readonly Offer[];
  faqs?: readonly Faq[];
  extra?: Record<string, unknown>[];
  firm?: boolean;
}) {
  const graph: Record<string, unknown>[] = [breadcrumbNode(crumbs)];

  if (firm && !pillar) {
    if (siteConfig.consultingEnabled) graph.push(organizationNode());
    graph.push(personNode());
  }

  if (!pillar && offers && offers.length > 0) {
    graph.push({
      "@type": "OfferCatalog",
      "@id": absoluteUrl("/offers#catalog"),
      name: "Starter offers",
      url: absoluteUrl("/offers"),
      itemListElement: offers.map((offer) => offerNode(offer)),
    });
  }

  if (pillar) {
    const url = absoluteUrl(pillarPath(pillar.slug));
    const service: Record<string, unknown> = {
      "@type": "Service",
      "@id": `${url}#service`,
      name: pillar.seoTitle,
      serviceType: pillar.name,
      description: `${pillar.heroLine} ${pillar.subhead}`,
      url,
      provider: { "@id": orgId },
      areaServed: areaServed(),
    };
    if (offers && offers.length > 0) {
      service.offers = offers.map((offer) => offerNode(offer));
    }
    graph.push(organizationNode(), personNode(), service);
  }

  if (faqs && faqs.length > 0) {
    const path = crumbs[crumbs.length - 1]?.path ?? "/";
    graph.push(faqPageNode(faqs, absoluteUrl(`${path}#faq`)));
  }

  if (extra) {
    graph.push(...extra);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

const connectServiceTypes = ["System integration", "API integration", "AI integration"] as const;

export function connectJsonLd(faqs: readonly Faq[], offer: Offer) {
  const pillar = getPillar("connect");
  const url = absoluteUrl("/connect");
  const services = connectServiceTypes.map((serviceType, index) => {
    const node: Record<string, unknown> = {
      "@type": "Service",
      "@id": `${url}#${serviceType.toLowerCase().replace(/\s+/g, "-")}`,
      name: index === 0 ? (pillar?.heroLine ?? "Connect") : serviceType,
      serviceType,
      description: pillar ? `${pillar.heroLine} ${pillar.subhead}` : serviceType,
      url,
      provider: { "@id": orgId },
      areaServed: areaServed(),
      dateModified: CONTENT_UPDATED,
    };
    if (index === 0) {
      node.offers = offerNode(offer);
    }
    return node;
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      personNode(),
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Connect", path: "/connect" },
      ]),
      ...services,
      faqPageNode(faqs, `${url}#faq`),
    ],
  };
}

export function buildJsonLd(faqs: readonly Faq[], offer: Offer) {
  const pillar = getPillar("build");
  const url = absoluteUrl("/build");
  const service: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: pillar?.heroLine ?? "Build",
    serviceType: "Custom software development",
    description: pillar ? `${pillar.heroLine} ${pillar.subhead}` : "Custom software.",
    url,
    provider: { "@id": orgId },
    areaServed: areaServed(),
    dateModified: CONTENT_UPDATED,
    offers: offerNode(offer),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      personNode(),
      breadcrumbNode([
        { name: "Home", path: "/" },
        { name: "Build", path: "/build" },
      ]),
      service,
      faqPageNode(faqs, `${url}#faq`),
    ],
  };
}

function publisherRef() {
  return { "@id": siteConfig.consultingEnabled ? orgId : personId };
}

export function openSourceNodes(project: OpenSourceProject): Record<string, unknown>[] {
  const url = absoluteUrl(project.path);
  const publisher = publisherRef();
  const application: Record<string, unknown> = {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: project.name,
    description: project.description,
    url,
    applicationCategory: project.applicationCategory,
    operatingSystem: project.operatingSystem,
    isAccessibleForFree: true,
    license: project.license,
    featureList: [...project.features],
    sameAs: project.links.map((link) => link.href),
    author: publisher,
    publisher,
    creator: publisher,
    dateModified: project.updated,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  if (project.installUrl) application.installUrl = project.installUrl;
  if (project.downloadUrl) application.downloadUrl = project.downloadUrl;

  if (project.path === HEYPOCKET_SYNC_PATH) {
    application.screenshot = heypocketShots.map((shot) => ({
      "@type": "ImageObject",
      url: absoluteUrl(shot.src),
      width: shot.width,
      height: shot.height,
      caption: shot.caption,
      description: shot.alt,
    }));
  }

  return [
    siteConfig.consultingEnabled ? organizationNode() : personNode(),
    application,
    {
      "@type": "SoftwareSourceCode",
      "@id": `${url}#source`,
      name: project.name,
      description: project.description,
      url,
      codeRepository: project.repoUrl,
      programmingLanguage: project.language,
      runtimePlatform: project.runtimePlatform,
      license: project.license,
      isAccessibleForFree: true,
      author: publisher,
      publisher,
      dateModified: project.updated,
    },
  ];
}

export function heypocketSyncNodes(): Record<string, unknown>[] {
  return openSourceNodes(getOpenSourceProject(HEYPOCKET_SYNC_PATH));
}

export function openSourceHubNodes(): Record<string, unknown>[] {
  const url = absoluteUrl(OPEN_SOURCE_PATH);
  return [
    siteConfig.consultingEnabled ? organizationNode() : personNode(),
    {
      "@type": "CollectionPage",
      "@id": `${url}#collection`,
      name: OPEN_SOURCE_TITLE,
      description: OPEN_SOURCE_DESCRIPTION,
      url,
      isPartOf: publisherRef(),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: openSourceProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: absoluteUrl(project.path),
        })),
      },
    },
  ];
}

export function birminghamPlaceNode() {
  return {
    "@type": "ProfessionalService",
    "@id": absoluteUrl(`${BIRMINGHAM_PATH}#local`),
    name: `${SITE_NAME}, Birmingham`,
    url: absoluteUrl(BIRMINGHAM_PATH),
    description: `Software consulting based in Birmingham, Alabama, meeting across the metro and working nationwide.`,
    provider: { "@id": orgId },
    address: postalAddress(),
    areaServed: areaServed(),
  };
}
