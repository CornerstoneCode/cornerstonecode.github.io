"use client";

import { useEffect } from "react";
import { Container } from "@/components/container";

export function LegacyRedirect({ href, label }: { href: string; label: string }) {
  useEffect(() => {
    window.location.replace(href);
  }, [href]);

  return (
    <Container className="py-32">
      <h1 className="display text-4xl">This page has moved.</h1>
      <p className="mt-6 text-lg">
        <a className="font-semibold underline underline-offset-4" href={href}>
          Continue to {label}
        </a>
      </p>
    </Container>
  );
}
