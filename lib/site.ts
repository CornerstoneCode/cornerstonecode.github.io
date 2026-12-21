import { BIRMINGHAM_PATH, siteConfig } from "@/lib/site-config";

export { BIRMINGHAM_PATH, siteConfig };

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

/** Visible site name. Mike Gotfryd while consulting is off. */
export const BRAND_NAME = siteConfig.consultingEnabled ? SITE_NAME : PRINCIPAL_NAME;

/** Title joiner. The personal site uses a bar, not a dot. */
export const TITLE_JOIN = siteConfig.consultingEnabled ? " · " : " | ";

export const PRINCIPAL_ROLE = siteConfig.consultingEnabled
  ? "Founder & Principal"
  : "Engineering leader and principal architect";

export const GITHUB_URL = "https://github.com/CornerstoneCode";

export const LINKEDIN_URL = "https://www.linkedin.com/in/mikegotfryd";

export const SESSIONIZE_URL = "https://sessionize.com/mike-gotfryd";

export const X_URL = "https://x.com/mikeg929770";

export const X_HANDLE = "@mikeg929770";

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

/** Header and form label. "Contact" while consulting is off. */
export const CONTACT_LABEL = siteConfig.consultingEnabled ? CONVERSATION_CTA : "Contact";

const consultingHeadline = "Connect your systems and put AI to work on them";
const showcaseHeadline = "Software engineering leader and principal architect.";

export const HERO_HEADLINE = siteConfig.consultingEnabled ? consultingHeadline : showcaseHeadline;

export const HERO_LINE_ONE = siteConfig.consultingEnabled ? "Connect your systems." : PRINCIPAL_NAME;

export const HERO_LINE_TWO = siteConfig.consultingEnabled ? "Put AI to work on them." : "";

export const HERO_SUPPORT = siteConfig.consultingEnabled
  ? "We serve organizations that run many business systems. Deep ERP and SaaS integration and governed, production AI agents set this work apart."
  : "Software engineering leader and principal architect. I build enterprise systems and production AI, and publish open source as CornerstoneCode.";

export const HOME_TITLE = siteConfig.consultingEnabled ? `${SITE_NAME} | ${consultingHeadline}` : PRINCIPAL_NAME;

export const SITE_DESCRIPTION = siteConfig.consultingEnabled
  ? "CornerstoneCode connects ERP and SaaS systems and runs governed production AI agents for organizations with many business systems."
  : "Mike Gotfryd is a software engineering leader who turns complex business challenges into reliable, scalable enterprise systems.";

export const SOCIAL_ALT = siteConfig.consultingEnabled
  ? `${SITE_NAME}. ${consultingHeadline}. ${LOCATION}.`
  : `${PRINCIPAL_NAME}. ${showcaseHeadline} ${LOCATION}. Selected work includes Construction Market Intelligence and Agentry / Keel.`;

export const SUPPORT_NOTE =
  "After a release, a monthly retainer covers hosting and maintenance, or managed care for an integration.";

export const OPEN_SOURCE_PATH = "/open-source";

export const SPEAKING_PATH = "/speaking";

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

const consultingNav = [
  { href: "/connect", label: "Connect" },
  { href: "/ai", label: "AI" },
  { href: "/modernize", label: "Modernize" },
  { href: "/build", label: "Build" },
  { href: OPEN_SOURCE_PATH, label: "Open source" },
  { href: SPEAKING_PATH, label: "Speaking" },
  { href: "/lead", label: "Lead" },
  { href: "/about", label: "About" },
] as const;

const showcaseNav = [
  { href: OPEN_SOURCE_PATH, label: "Open source" },
  { href: SPEAKING_PATH, label: "Speaking" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const primaryNav: readonly { href: string; label: string }[] = siteConfig.consultingEnabled ? consultingNav : showcaseNav;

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
  SPEAKING_PATH,
  "/work/market-intelligence",
  "/work/agent-control-plane",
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

export const CONTENT_UPDATED = "2026-12-21";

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
