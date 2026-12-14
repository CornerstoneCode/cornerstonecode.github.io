import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

const socialAlt =
  "CornerstoneCode: we build, connect, and modernize the software your business runs on. Birmingham, Alabama.";

const socialImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: socialAlt,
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
}: {
  title: string;
  description: string;
  path: string;
  /** Use for the home page so the title template is not applied twice. */
  absolute?: boolean;
}): Metadata {
  const socialTitle = absolute ? title : `${title} · ${SITE_NAME}`;
  const canonical = canonicalPath(path);

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [socialImage.url],
    },
  };
}
