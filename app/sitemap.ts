import type { MetadataRoute } from "next";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { HEYPOCKET_SYNC_UPDATED } from "@/lib/open-source";
import { BIRMINGHAM_PATH, CONTENT_UPDATED, HEYPOCKET_SYNC_PATH, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/offers`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/services`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE_URL}${BIRMINGHAM_PATH}`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    {
      url: `${SITE_URL}${HEYPOCKET_SYNC_PATH}`,
      lastModified: HEYPOCKET_SYNC_UPDATED,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    { url: `${SITE_URL}/llms.txt`, lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = pillars.map((pillar) => ({
    url: `${SITE_URL}${pillarPath(pillar.slug)}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...pillarRoutes];
}
