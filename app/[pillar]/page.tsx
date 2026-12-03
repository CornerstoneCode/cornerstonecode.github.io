import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AiPage } from "@/components/ai/ai-page";
import { BuildPage } from "@/components/build-page";
import { ConnectPage } from "@/components/connect-page";
import { LeadPage } from "@/components/lead/lead-page";
import { ModernizePage } from "@/components/modernize/modernize-page";
import { AI_META_DESCRIPTION, AI_TITLE } from "@/lib/ai";
import { BUILD_META_DESCRIPTION, BUILD_TITLE } from "@/lib/build";
import { CONNECT_META_DESCRIPTION, CONNECT_TITLE } from "@/lib/connect";
import { LEAD_META_DESCRIPTION, LEAD_TITLE } from "@/lib/lead";
import { MODERNIZE_META_DESCRIPTION, MODERNIZE_TITLE } from "@/lib/modernize";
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
  if (pillar.slug === "build") {
    return pageMetadata({
      title: BUILD_TITLE,
      description: BUILD_META_DESCRIPTION,
      path: "/build",
      absolute: true,
    });
  }
  if (pillar.slug === "connect") {
    return pageMetadata({
      title: CONNECT_TITLE,
      description: CONNECT_META_DESCRIPTION,
      path: "/connect",
      absolute: true,
    });
  }
  if (pillar.slug === "modernize") {
    return pageMetadata({
      title: MODERNIZE_TITLE,
      description: MODERNIZE_META_DESCRIPTION,
      path: "/modernize",
      absolute: true,
    });
  }
  if (pillar.slug === "lead") {
    return pageMetadata({
      title: LEAD_TITLE,
      description: LEAD_META_DESCRIPTION,
      path: "/lead",
      absolute: true,
    });
  }
  if (pillar.slug === "ai") {
    return pageMetadata({
      title: AI_TITLE,
      description: AI_META_DESCRIPTION,
      path: "/ai",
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
  if (pillar.slug === "build") {
    return <BuildPage />;
  }
  if (pillar.slug === "connect") {
    return <ConnectPage />;
  }
  if (pillar.slug === "modernize") {
    return <ModernizePage />;
  }
  if (pillar.slug === "lead") {
    return <LeadPage />;
  }
  return <AiPage />;
}
