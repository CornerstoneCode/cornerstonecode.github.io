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

export const LOCATION = "Birmingham, Alabama";

export const HERO_HEADLINE = "Build. Connect. Modernize.";

export const HERO_SUBHEAD =
  "We build, connect, and modernize the software your business runs on.";

export const HERO_SUBLINE =
  "Founder-led in Birmingham: the person who designs the system is the person who builds it.";

export const SITE_DESCRIPTION =
  "Birmingham, Alabama consultancy for clients nationwide and remote. We build custom software, connect the systems you already run, modernize aging applications, and put AI to work with a senior engineer on the job.";

export const SUPPORT_NOTE =
  "After a release, a monthly retainer covers hosting and maintenance, or managed care for an integration.";

export const BIRMINGHAM_PATH = "/birmingham-software-consulting";

export const HEYPOCKET_SYNC_PATH = "/open-source/heypocket-sync";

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
  { href: "/build", label: "Build" },
  { href: "/connect", label: "Connect" },
  { href: "/modernize", label: "Modernize" },
  { href: "/lead", label: "Lead" },
  { href: "/ai", label: "AI" },
  { href: "/about", label: "About" },
] as const;

const darkHeroPaths = new Set([
  "/",
  "/about",
  "/contact",
  "/build",
  "/connect",
  "/modernize",
  "/lead",
  "/ai",
  BIRMINGHAM_PATH,
  HEYPOCKET_SYNC_PATH,
]);

export function isDarkHero(pathname: string): boolean {
  return darkHeroPaths.has(pathname);
}

export const CONTENT_UPDATED = "2026-11-03";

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
    detail: "With Mike, not a salesperson. Bring the systems, the application, or the decision. If it is not a fit, you hear that on the call.",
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
