/**
 * One switch for the consulting practice.
 *
 * `consultingEnabled` is false, so the public site is a personal showcase for
 * Mike Gotfryd. Open source is published as CornerstoneCode on GitHub. Consulting page code
 * and copy stay in the repo. While the flag is false, the routes below are
 * omitted from the published static export (prerendered as not-found, then
 * deleted from `out/`), and they are
 * removed from navigation, the footer, the sitemap, structured data, llms.txt,
 * and internal links:
 *
 * /connect, /ai, /modernize, /build, /lead, /services, /offers,
 * /birmingham-software-consulting
 *
 * Set `consultingEnabled` to true and rebuild to restore the consulting site.
 */
export const siteConfig: { readonly consultingEnabled: boolean } = {
  consultingEnabled: false,
};

export const BIRMINGHAM_PATH = "/birmingham-software-consulting";

export const consultingPaths = [
  "/connect",
  "/ai",
  "/modernize",
  "/build",
  "/lead",
  "/services",
  "/offers",
  BIRMINGHAM_PATH,
] as const;

/** Index of a consulting optional catch-all. The page 404s while the flag is false. */
export function consultingIndexParams(): { slug: string[] }[] {
  return [{ slug: [] }];
}
