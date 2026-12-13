import type { Metadata } from "next";
import { Suspense } from "react";
import { ArtPreview } from "@/components/art/art-preview";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Drawn to fit",
  robots: { index: false, follow: false },
};

export default function DrawnToFitPage() {
  return (
    <Suspense fallback={null}>
      <ArtPreview />
    </Suspense>
  );
}
