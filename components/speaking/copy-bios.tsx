"use client";

import { useId, useState } from "react";

type CopyTarget = "short" | "long";

export function CopyBios({ shortBio, longBio }: { shortBio: string; longBio: string }) {
  const statusId = useId();
  const [copied, setCopied] = useState<CopyTarget | null>(null);
  const [failed, setFailed] = useState(false);

  async function copy(target: CopyTarget, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setFailed(false);
      setCopied(target);
      window.setTimeout(() => {
        setCopied((current) => (current === target ? null : current));
      }, 2500);
    } catch {
      setCopied(null);
      setFailed(true);
    }
  }

  const status = failed
    ? "Copy failed. Select the bio text and copy it yourself."
    : copied === "short"
      ? "Short bio copied."
      : copied === "long"
        ? "Long bio copied."
        : "";

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button
          type="button"
          className="btn-ink inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold"
          onClick={() => copy("short", shortBio)}
        >
          {copied === "short" ? "Short bio copied" : "Copy short bio"}
        </button>
        <button
          type="button"
          className="btn-bronze inline-flex min-h-11 items-center justify-center px-5 text-sm font-semibold"
          onClick={() => copy("long", longBio)}
        >
          {copied === "long" ? "Long bio copied" : "Copy long bio"}
        </button>
      </div>
      <p id={statusId} className="mt-3 min-h-6 text-sm leading-relaxed text-body" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
