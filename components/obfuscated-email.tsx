"use client";

import type { FocusEvent, PointerEvent } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const separator = CONTACT_EMAIL.indexOf("@");
const local = separator === -1 ? CONTACT_EMAIL : CONTACT_EMAIL.slice(0, separator);
const domain = separator === -1 ? "" : CONTACT_EMAIL.slice(separator + 1);
const mailto = `mailto:${local}@${domain}`;

function arm(event: FocusEvent<HTMLAnchorElement> | PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.href = mailto;
}

export function ObfuscatedEmail({ className }: { className?: string }) {
  return (
    <a className={className} role="link" aria-label={`${local} at ${domain}`} tabIndex={0} onFocus={arm} onPointerDown={arm}>
      <span aria-hidden="true">{local}</span>
      <span aria-hidden="true">@</span>
      <span aria-hidden="true">{domain}</span>
    </a>
  );
}
