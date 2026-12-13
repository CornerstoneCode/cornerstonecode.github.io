import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegacyRedirect } from "@/components/legacy-redirect";

const destinations = {
  build: { href: "/build/", label: "Build" },
  connect: { href: "/connect/", label: "Connect" },
  modernize: { href: "/modernize/", label: "Modernize" },
  lead: { href: "/lead/", label: "Lead" },
} as const;

type LegacySlug = keyof typeof destinations;

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(destinations).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations[slug as LegacySlug];
  if (!destination) return {};
  return {
    title: "Page moved",
    robots: { index: false, follow: true },
    alternates: { canonical: destination.href },
  };
}

export default async function LegacyServiceRedirect({ params }: RouteProps) {
  const { slug } = await params;
  const destination = destinations[slug as LegacySlug];
  if (!destination) notFound();
  return <LegacyRedirect href={destination.href} label={destination.label} />;
}
