import type { Metadata } from "next";
import { ArtPreview } from "@/components/art/art-preview";

export const metadata: Metadata = {
  title: "Drawn to fit",
  robots: { index: false, follow: false },
};

export default async function DrawnToFitPage({
  searchParams,
}: {
  searchParams: Promise<{ frame?: string }>;
}) {
  const { frame } = await searchParams;
  return <ArtPreview frame={frame ?? "gallery"} />;
}
