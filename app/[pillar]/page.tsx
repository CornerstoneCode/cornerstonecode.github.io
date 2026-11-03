import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConnectPage } from "@/components/connect-page";
import { PillarPage } from "@/components/pillar-page";
import { CONNECT_META_DESCRIPTION, CONNECT_TITLE } from "@/lib/connect";
import { pageMetadata } from "@/lib/metadata";
import { getPillar, pillars } from "@/lib/services";
import { pillarPath } from "@/lib/slugs";

type PillarRouteProps = {
  params: Promise<{ pillar: string }>;
};

export function generateStaticParams() {
  return pillars.map((pillar) => ({ pillar: pillar.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PillarRouteProps): Promise<Metadata> {
  const { pillar: slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) {
    return {};
  }
  if (pillar.slug === "connect") {
    return pageMetadata({
      title: CONNECT_TITLE,
      description: CONNECT_META_DESCRIPTION,
      path: "/connect",
      absolute: true,
    });
  }
  return pageMetadata({
    title: pillar.seoTitle,
    description: pillar.metaDescription,
    path: pillarPath(pillar.slug),
  });
}

export default async function PillarRoute({ params }: PillarRouteProps) {
  const { pillar: slug } = await params;
  const pillar = getPillar(slug);
  if (!pillar) {
    notFound();
  }
  if (pillar.slug === "connect") {
    return <ConnectPage />;
  }
  return <PillarPage pillar={pillar} />;
}
