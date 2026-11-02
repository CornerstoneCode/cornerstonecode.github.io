/**
 * Canonical site URL.
 * TODO: Mike — confirm the production domain before launch.
 * public/llms.txt repeats this URL and CONTACT_EMAIL.
 */
export const SITE_URL = "https://cornerstonecode.com";

/**
 * Public inbox used by the brief form's mailto fallback.
 * TODO: Mike — replace with the real CornerstoneCode address.
 */
export const CONTACT_EMAIL = "hello@example.com";

export const SITE_NAME = "CornerstoneCode";

export const PRINCIPAL_NAME = "Mike Gotfryd";

export const LOCATION = "Birmingham, Alabama";

export const HERO_HEADLINE = "Build. Connect. Modernize.";

export const HERO_SUBHEAD =
  "We build, connect, and modernize the software your business runs on.";

export const HERO_SUBLINE =
  "Engineering leadership and AI strategy are part of the same practice. AI runs through the work.";

export const SITE_DESCRIPTION =
  "Birmingham, Alabama consultancy for clients nationwide and remote. We build, connect, and modernize the software your business runs on, with AI strategy.";

export const SUPPORT_NOTE =
  "A retainer keeps the same practice on the system after release: hosting, maintenance, and the next change.";

export const CONTENT_UPDATED = "2026-11-02";

export type EngagementRow = {
  code: string;
  type: string;
  scope: string;
  pillar: string;
};

export const engagementSheet: readonly EngagementRow[] = [
  {
    code: "01",
    type: "Project build",
    scope: "A web app, a mobile app, or a custom tool, through a first release.",
    pillar: "Build",
  },
  {
    code: "02",
    type: "Integration sprint",
    scope: "APIs, data movement, reporting, or an MCP server with an explicit boundary.",
    pillar: "Connect",
  },
  {
    code: "03",
    type: "Modernize and host",
    scope: "A legacy application updated, then hosted and maintained, with CI/CD.",
    pillar: "Modernize",
  },
  {
    code: "04",
    type: "Fractional leadership",
    scope: "A CTO seat, an architecture review, diligence, or AI readiness.",
    pillar: "Lead",
  },
  {
    code: "05",
    type: "Ongoing retainer",
    scope: "Hosting, maintenance, and the next change after the release.",
    pillar: "Any",
  },
];
