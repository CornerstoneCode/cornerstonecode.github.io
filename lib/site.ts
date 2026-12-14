/** Canonical site URL. Published on GitHub Pages. */
export const SITE_URL = "https://cornerstonecode.github.io";

const FILE_PATH = /\/[^/]+\.[a-z0-9]+$/i;

/** Absolute URL for a site path. Pages use a trailing slash. Files do not. */
export function absoluteUrl(path = "/"): string {
  const hashAt = path.indexOf("#");
  const hash = hashAt === -1 ? "" : path.slice(hashAt);
  const bare = hashAt === -1 ? path : path.slice(0, hashAt);
  const normalized = bare.startsWith("/") ? bare : `/${bare}`;
  if (normalized === "/") return `${SITE_URL}/${hash}`;
  if (FILE_PATH.test(normalized)) return `${SITE_URL}${normalized}${hash}`;
  const slashed = normalized.endsWith("/") ? normalized : `${normalized}/`;
  return `${SITE_URL}${slashed}${hash}`;
}

/** Inbox for the brief form and public contact links. */
export const CONTACT_EMAIL = "mike.gotfryd@icloud.com";

export const SITE_NAME = "CornerstoneCode";

export const PRINCIPAL_NAME = "Mike Gotfryd";

export const PRINCIPAL_ROLE = "Founder & Principal";

export const GITHUB_URL = "https://github.com/CornerstoneCode";

export const LINKEDIN_URL = "https://www.linkedin.com/in/mikegotfryd";

export const SESSIONIZE_URL = "https://sessionize.com/mike-gotfryd";

export const PRINCIPAL_MARKS = [
  "UAB Computer Science Alumnus",
  "Strategic AI Advisory Board Member",
  ".NET Foundation Member",
  "Open-Source Contributor",
  "Conference Speaker",
  "Certified ScrumMaster",
  "Applied Leadership",
] as const;

export const PRINCIPAL_CREDENTIALS = `${PRINCIPAL_MARKS.join(". ")}.`;

export const LOCATION = "Birmingham, Alabama";

export const CONVERSATION_CTA = "Start a conversation";

export const HERO_HEADLINE = "Connect your systems and put AI to work on them";

export const HERO_LINE_ONE = "Connect your systems.";

export const HERO_LINE_TWO = "Put AI to work on them.";

export const HERO_SUPPORT =
  "We serve organizations that run many business systems. Deep ERP and SaaS integration and governed, production AI agents set this work apart.";

export const HOME_TITLE = `${SITE_NAME} | ${HERO_HEADLINE}`;

export const SITE_DESCRIPTION =
  "CornerstoneCode connects ERP and SaaS systems and runs governed production AI agents for organizations with many business systems.";

export const SOCIAL_ALT = `${SITE_NAME}. ${HERO_HEADLINE}. ${LOCATION}.`;

export const SUPPORT_NOTE =
  "After a release, a monthly retainer covers hosting and maintenance, or managed care for an integration.";

export const BIRMINGHAM_PATH = "/birmingham-software-consulting";

export const OPEN_SOURCE_PATH = "/open-source";

export const HEYPOCKET_SYNC_PATH = "/open-source/heypocket-sync";

export const EFCORE_SQLITE_PATH = "/open-source/efcore-sqlite-concurrency";

export const DEPLOYSLIM_PATH = "/open-source/deployslim";

export const METRO_CITIES = [
  "Hoover",
  "Vestavia Hills",
  "Homewood",
  "Mountain Brook",
  "Trussville",
  "Pelham",
] as const;

export const REACH_CITIES = ["Tuscaloosa", "Huntsville"] as const;

export const primaryNav = [
  { href: "/connect", label: "Connect" },
  { href: "/ai", label: "AI" },
  { href: "/modernize", label: "Modernize" },
  { href: "/build", label: "Build" },
  { href: OPEN_SOURCE_PATH, label: "Open source" },
  { href: "/lead", label: "Lead" },
  { href: "/about", label: "About" },
] as const;

const darkHeroPaths = new Set([
  "/",
  "/about",
  "/contact",
  "/services",
  "/build",
  "/connect",
  "/modernize",
  "/lead",
  "/ai",
  BIRMINGHAM_PATH,
  OPEN_SOURCE_PATH,
  HEYPOCKET_SYNC_PATH,
  EFCORE_SQLITE_PATH,
  DEPLOYSLIM_PATH,
]);

/** usePathname includes a trailing slash when trailingSlash is enabled. */
export function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function isDarkHero(pathname: string): boolean {
  return darkHeroPaths.has(normalizePath(pathname));
}

export const CONTENT_UPDATED = "2026-12-14";

export function formatContentDate(iso: string = CONTENT_UPDATED): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year ?? 2026, (month ?? 1) - 1, day ?? 1)));
}

export type EngagementStep = {
  title: string;
  detail: string;
};

export const engagementSteps: readonly EngagementStep[] = [
  {
    title: "Free 30-minute call",
    detail: "Bring the systems, the application, or the decision. If we are not the right fit, you hear that on the call.",
  },
  {
    title: "Fixed-fee assessment",
    detail: "A named first step: an audit, a blueprint, a health check, a readiness assessment, or an architecture review. The fee is credited if you continue within 60 days.",
  },
  {
    title: "Fixed-scope build or integration",
    detail: "Priced from the assessment. You approve the scope and the price before that work starts.",
  },
  {
    title: "Run",
    detail: "A monthly retainer for hosting and maintenance, or for a managed integration: monitoring, fixes, and the next change.",
  },
];

export const RETAINER_NOTE =
  "In parallel, a fractional CTO retainer is one or two days a week, month to month. It can start with a build, or without one.";
