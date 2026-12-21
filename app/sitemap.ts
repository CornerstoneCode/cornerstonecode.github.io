import type { MetadataRoute } from "next";
import { pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";
import { OPEN_SOURCE_UPDATED, openSourceProjects } from "@/lib/open-source";
import { siteConfig } from "@/lib/site-config";
import { AGENT_CONTROL_PLANE_PATH } from "@/lib/agent-control-plane";
import { MARKET_INTELLIGENCE_PATH } from "@/lib/market-intelligence";
import { absoluteUrl, BIRMINGHAM_PATH, CONTENT_UPDATED, OPEN_SOURCE_PATH, SPEAKING_PATH } from "@/lib/site";

export const dynamic = "force-static";

function showcaseSitemap(lastModified: string): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl(SPEAKING_PATH), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl(MARKET_INTELLIGENCE_PATH), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl(AGENT_CONTROL_PLANE_PATH), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "yearly", priority: 0.7 },
    {
      url: absoluteUrl(OPEN_SOURCE_PATH),
      lastModified: OPEN_SOURCE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...openSourceProjects.map((project) => ({
      url: absoluteUrl(project.path),
      lastModified: project.updated,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl("/llms.txt"), lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  if (!siteConfig.consultingEnabled) return showcaseSitemap(lastModified);
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified, changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/offers"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/services"), lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/about"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: absoluteUrl(SPEAKING_PATH), lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: absoluteUrl(MARKET_INTELLIGENCE_PATH), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl(AGENT_CONTROL_PLANE_PATH), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl(BIRMINGHAM_PATH), lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/contact"), lastModified, changeFrequency: "yearly", priority: 0.7 },
    {
      url: absoluteUrl(OPEN_SOURCE_PATH),
      lastModified: OPEN_SOURCE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...openSourceProjects.map((project) => ({
      url: absoluteUrl(project.path),
      lastModified: project.updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    { url: absoluteUrl("/llms.txt"), lastModified, changeFrequency: "monthly", priority: 0.3 },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = pillars.map((pillar) => ({
    url: absoluteUrl(pillarPath(pillar.slug)),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...pillarRoutes];
}
