import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PageFade } from "@/components/page-fade";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkipLink } from "@/components/skip-link";
import { siteConfig } from "@/lib/site-config";
import { BRAND_NAME, PRINCIPAL_NAME, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_ALT, TITLE_JOIN } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.consultingEnabled ? `${SITE_NAME}: Software consultancy` : PRINCIPAL_NAME,
    template: `%s${TITLE_JOIN}${BRAND_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: BRAND_NAME,
  authors: [{ name: PRINCIPAL_NAME, url: SITE_URL }],
  creator: PRINCIPAL_NAME,
  robots: { index: true, follow: true },
  openGraph: {
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: SOCIAL_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#110f0d",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-bone font-sans text-copy">
        <SkipLink />
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1">
          <PageFade>{children}</PageFade>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
