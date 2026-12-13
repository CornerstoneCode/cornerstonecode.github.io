import type { MetadataRoute } from "next";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { HEYPOCKET_SYNC_UPDATED } from "@/lib/open-source";
import { BIRMINGHAM_PATH, CONTENT_UPDATED, HEYPOCKET_SYNC_PATH, SITE_URL, pageUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: pageUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: pageUrl("/offers"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: pageUrl("/services"), lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: pageUrl("/about"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: pageUrl(BIRMINGHAM_PATH), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: pageUrl("/contact"), lastModified, changeFrequency: "yearly", priority: 0.7 },
    {
      url: pageUrl(HEYPOCKET_SYNC_PATH),
      lastModified: HEYPOCKET_SYNC_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: `${SITE_URL}/llms.txt`, lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = pillars.map((pillar) => ({
    url: pageUrl(pillarPath(pillar.slug)),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...pillarRoutes];
}
