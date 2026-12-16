import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PillarPage } from "@/components/pillar-page";
import { pageMetadata } from "@/lib/metadata";
import { getPillar, pillars } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";
import { pillarPath } from "@/lib/slugs";

type PillarRouteProps = {
  params: Promise<{ pillar: string }>;
};

export function generateStaticParams() {
  return pillars.map((pillar) => ({ pillar: pillar.slug }));
}

export const dynamic = "force-static";

export const dynamicParams = false;

export async function generateMetadata({ params }: PillarRouteProps): Promise<Metadata> {
  if (!siteConfig.consultingEnabled) {
    return { robots: { index: false, follow: false } };
  }
  const { pillar: slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) {
    return {};
  }
  return pageMetadata({
    title: pillar.heroLine.replace(/\.$/, ""),
    description: pillar.metaDescription,
    path: pillarPath(pillar.slug),
  });
}

export default async function PillarRoute({ params }: PillarRouteProps) {
  if (!siteConfig.consultingEnabled) notFound();
  const { pillar: slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) {
    notFound();
  }
  return <PillarPage pillar={pillar} />;
}
