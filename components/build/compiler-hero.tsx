"use client";

import { FieldHero } from "@/components/build/living-hero";
import { COMPILER_VISUAL_TEXT } from "@/lib/build";

export function CompilerHero() {
  return <FieldHero mode="compiler" description={COMPILER_VISUAL_TEXT} />;
}
