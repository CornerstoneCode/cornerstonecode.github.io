import type { Metadata } from "next";
import { BRAND_NAME, SOCIAL_ALT, TITLE_JOIN } from "@/lib/site";

const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: SOCIAL_ALT,
};

function canonicalPath(path: string): string {
  if (path === "/") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
  profile = false,
  image,
}: {
  title: string;
  description: string;
  path: string;
  /** Use for the home page so the title template is not applied twice. */
  absolute?: boolean;
  /** Home page while the site is a personal showcase. */
  profile?: boolean;
  image?: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
}): Metadata {
  const social = image ?? socialImage;
  const socialTitle = absolute ? title : `${title}${TITLE_JOIN}${BRAND_NAME}`;
  const canonical = canonicalPath(path);
  const openGraph = profile
    ? {
        title: socialTitle,
        description,
        url: canonical,
        siteName: BRAND_NAME,
        locale: "en_US",
        type: "profile" as const,
        firstName: "Mike",
        lastName: "Gotfryd",
        username: "mikeg929770",
        images: [social],
      }
    : {
        title: socialTitle,
        description,
        url: canonical,
        siteName: BRAND_NAME,
        locale: "en_US",
        type: "website" as const,
        images: [social],
      };

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [social],
    },
  };
}
