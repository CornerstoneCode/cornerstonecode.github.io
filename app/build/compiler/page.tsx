import type { Metadata } from "next";
import { BuildPage } from "@/components/build-page";
import { CompilerHero } from "@/components/build/compiler-hero";
import { BUILD_META_DESCRIPTION, BUILD_TITLE } from "@/lib/build";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: BUILD_TITLE,
    description: BUILD_META_DESCRIPTION,
    path: "/build/compiler",
    absolute: true,
  }),
  robots: { index: false, follow: false },
};

export default function CompilerPreviewPage() {
  return <BuildPage hero={<CompilerHero />} indexed={false} />;
}
