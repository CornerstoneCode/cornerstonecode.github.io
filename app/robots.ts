import type { MetadataRoute } from "next";
import { consultingPaths, siteConfig } from "@/lib/site-config";
import { absoluteUrl, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const aiCrawlers = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "Amazonbot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  const rule = (userAgent: string) =>
    siteConfig.consultingEnabled
      ? { userAgent, allow: "/" }
      : {
          userAgent,
          allow: "/",
          disallow: [...consultingPaths],
        };
  return {
    rules: [rule("*"), ...aiCrawlers.map((userAgent) => rule(userAgent))],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
